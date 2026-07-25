import { execSync } from "child_process";
import dns from "dns/promises";
import mongoose from "mongoose";

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var mongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = global.mongooseCache ?? {
  conn: null,
  promise: null,
};

if (!global.mongooseCache) {
  global.mongooseCache = cached;
}

function parseMongoSrvUri(uri: string) {
  const withoutScheme = uri.replace("mongodb+srv://", "");
  const [authority, rest = ""] = withoutScheme.split("/");
  const [credentials, hostname] = authority.split("@");

  if (!credentials || !hostname) {
    throw new Error("Invalid MongoDB connection string.");
  }

  const [username, password] = credentials.split(":");
  const [pathname = "", query = ""] = rest.split("?");
  const database = pathname || "brightpath";

  return {
    username: decodeURIComponent(username),
    password: decodeURIComponent(password),
    hostname,
    database,
    query,
  };
}

async function resolveSrvRecords(hostname: string) {
  try {
    return await dns.resolveSrv(`_mongodb._tcp.${hostname}`);
  } catch {
    if (process.platform !== "win32") {
      throw new Error(
        "Could not resolve MongoDB cluster address. Use a standard mongodb:// connection string in .env.local.",
      );
    }

    const output = execSync(`nslookup -type=SRV _mongodb._tcp.${hostname}`, {
      encoding: "utf8",
    });

    const records: Array<{ name: string; port: number }> = [];
    const lines = output.split(/\r?\n/);

    for (let index = 0; index < lines.length; index += 1) {
      const line = lines[index];
      if (!line.includes("svr hostname")) {
        continue;
      }

      const hostMatch = line.match(/svr hostname\s*=\s*(\S+)/);
      const portLine = lines[index - 1] ?? "";
      const portMatch = portLine.match(/port\s*=\s*(\d+)/);

      if (hostMatch?.[1] && portMatch?.[1]) {
        records.push({
          name: hostMatch[1],
          port: Number(portMatch[1]),
        });
      }
    }

    if (records.length === 0) {
      throw new Error(
        "Could not resolve MongoDB cluster address. Check your connection string and internet connection.",
      );
    }

    return records;
  }
}

async function resolveTxtOptions(hostname: string) {
  try {
    const txtRecords = await dns.resolveTxt(`_mongodb._tcp.${hostname}`);
    return txtRecords.map((record) => record.join("")).join("&");
  } catch {
    if (process.platform !== "win32") {
      return "authSource=admin";
    }

    const output = execSync(`nslookup -type=TXT _mongodb._tcp.${hostname}`, {
      encoding: "utf8",
    });

    const match = output.match(/"([^"]+)"/);
    return match?.[1] ?? "authSource=admin";
  }
}

async function toStandardMongoUri(uri: string): Promise<string> {
  if (!uri.startsWith("mongodb+srv://")) {
    return uri;
  }

  const parsed = parseMongoSrvUri(uri);
  const srvRecords = await resolveSrvRecords(parsed.hostname);
  const txtOptions = await resolveTxtOptions(parsed.hostname);
  const hosts = srvRecords.map((record) => `${record.name}:${record.port}`).join(",");
  const params = new URLSearchParams(parsed.query);

  for (const option of txtOptions.split("&")) {
    const [key, value] = option.split("=");
    if (key && value && !params.has(key)) {
      params.set(key, value);
    }
  }

  if (!params.has("ssl")) {
    params.set("ssl", "true");
  }

  const auth = `${encodeURIComponent(parsed.username)}:${encodeURIComponent(parsed.password)}`;

  return `mongodb://${auth}@${hosts}/${parsed.database}?${params.toString()}`;
}

async function connectDB(): Promise<typeof mongoose> {
  const mongoUri = process.env.MONGODB_URI;

  if (
    !mongoUri ||
    mongoUri.includes("PASTE_YOUR_MONGODB_CONNECTION_STRING_HERE")
  ) {
    throw new Error(
      "MONGODB_URI is not configured. Add your MongoDB connection string to .env.local.",
    );
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = (async () => {
      const resolvedUri = await toStandardMongoUri(mongoUri);
      return mongoose.connect(resolvedUri, {
        serverSelectionTimeoutMS: 15000,
      });
    })().then((connection) => {
      cached.conn = connection;
      return connection;
    });
  }

  try {
    return await cached.promise;
  } catch (error) {
    cached.promise = null;
    cached.conn = null;
    throw error;
  }
}

export default connectDB;

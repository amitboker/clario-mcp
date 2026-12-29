/** Loaded before the server in tests: any attempt to reach a network ends it. */
import dgram from "node:dgram";
import dns from "node:dns";
import net from "node:net";

const refuse = (what: string) => () => {
  process.stderr.write(`Tried to use the network: ${what}\n`);
  process.exit(9);
};
net.Socket.prototype.connect = refuse("connect") as never;
net.Server.prototype.listen = refuse("listen") as never;
dgram.createSocket = refuse("udp") as never;
dns.lookup = refuse("dns") as never;
globalThis.fetch = refuse("fetch") as never;

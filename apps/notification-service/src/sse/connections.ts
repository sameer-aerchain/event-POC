import type { ServerResponse } from "node:http";

const clients = new Map<string, Set<ServerResponse>>();

export function addClient(userId: string, res: ServerResponse) {
  if (!clients.has(userId)) {
    clients.set(userId, new Set());
  }
  clients.get(userId)!.add(res);
}

export function removeClient(userId: string, res: ServerResponse) {
  clients.get(userId)?.delete(res);
}

export function notifyUser(userId: string, data: unknown) {
  clients.get(userId)?.forEach(res => {
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  });
}

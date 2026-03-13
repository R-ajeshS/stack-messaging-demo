
export type User = 'User A' | 'User B';

export interface MessageData {
  id: string;
  content: string;
  sender: User;
  timestamp: Date;
}

/**
 * Linked List Node for the Stack
 */
export class MessageNode {
  data: MessageData;
  next: MessageNode | null = null;

  constructor(data: MessageData) {
    this.data = data;
  }
}

/**
 * Stack operation log entry
 */
export interface OperationLog {
  id: string;
  type: 'PUSH' | 'POP';
  message: string;
  timestamp: Date;
}

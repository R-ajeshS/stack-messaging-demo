
import { MessageData, MessageNode } from './types';

/**
 * A Stack implementation using a Linked List (LIFO - Last In First Out).
 * This class handles the logical operations of the stack.
 */
export class MessageStack {
  private topNode: MessageNode | null = null;
  private size: number = 0;

  /**
   * PUSH: Adds a new message to the top of the stack.
   * LIFO Logic: The new node points to the previous top.
   */
  push(data: MessageData): void {
    const newNode = new MessageNode(data);
    newNode.next = this.topNode;
    this.topNode = newNode;
    this.size++;
  }

  /**
   * POP: Removes and returns the top message from the stack.
   * LIFO Logic: The top is replaced by the next node in the sequence.
   */
  pop(): MessageData | null {
    if (this.isEmpty()) return null;
    
    const poppedData = this.topNode!.data;
    this.topNode = this.topNode!.next;
    this.size--;
    return poppedData;
  }

  /**
   * PEEK: Returns the top message without removing it.
   */
  peek(): MessageData | null {
    return this.topNode ? this.topNode.data : null;
  }

  isEmpty(): boolean {
    return this.topNode === null;
  }

  getSize(): number {
    return this.size;
  }

  /**
   * Utility to convert stack to an array for React rendering.
   * Returns items from Top to Bottom (Display order).
   */
  toArray(): MessageData[] {
    const result: MessageData[] = [];
    let current = this.topNode;
    while (current) {
      result.push(current.data);
      current = current.next;
    }
    return result;
  }

  /**
   * Utility to convert stack to an array for storage visualization.
   * Returns items from Bottom to Top (Internal Storage order).
   */
  toInternalStorageArray(): MessageData[] {
    return this.toArray().reverse();
  }
}

class Node {
  constructor() {
    this.value = null;
    this.nextNode = null;
  }
}

export class LinkedList {
  constructor() {
    this.head = new Node();
    this.head.value = -1;
    this.tail = this.head;

    this.size = 0;
  }

  append(value) {
    const newNode = new Node();
    newNode.value = value;

    this.tail.nextNode = newNode;
    this.tail = newNode;
    this.size += 1;
  }

  prepend(value) {
    const newNode = new Node();
    newNode.value = value;

    newNode.nextNode = this.head.nextNode;
    this.head.nextNode = newNode;

    if (this.tail === this.head) {
      this.tail = newNode;
    }

    this.size += 1;
  }

  insertAt(value, index) {
    if (index < 0 || index > this.size) {
      throw new Error("index out of bounds");
    }

    let currentIndex = 0;
    let currentNode = this.head;

    while (currentNode !== null && currentIndex < index) {
      currentNode = currentNode.nextNode;
      currentIndex += 1;
    }

    const newNode = new Node();
    newNode.value = value;

    newNode.nextNode = currentNode.nextNode;
    currentNode.nextNode = newNode;

    if (this.tail === currentNode) {
      this.tail = newNode;
    }

    this.size += 1;
  }

  removeAt(index) {
    if (index < 0 || index > this.size) {
      return null;
    }

    let currentIndex = 0;
    let currentNode = this.head;

    while (currentNode !== null && currentIndex < index) {
      currentNode = currentNode.nextNode;
      currentIndex += 1;
    }

    const removedNode = currentNode.nextNode;

    if (this.tail === currentNode.nextNode) {
      this.tail = currentNode;
    }

    currentNode.nextNode = currentNode.nextNode.nextNode;

    this.size -= 1;

    return removedNode;
  }

  at(index) {
    if (index < 0 || index > this.size) {
      throw new Error("index out of bounds");
    }

    let currentIndex = 0;
    let currentNode = this.head.nextNode;

    while (currentNode !== null && currentIndex < index) {
      currentNode = currentNode.nextNode;
      currentIndex += 1;
    }

    return currentNode;
  }

  pop() {
    let currentNode = this.head;

    while (
      currentNode.nextNode !== null &&
      currentNode.nextNode.nextNode !== null
    ) {
      currentNode = currentNode.nextNode;
    }

    const lastNode = currentNode.nextNode;
    this.tail = currentNode;
    currentNode.nextNode = null;

    this.size -= 1;

    return lastNode;
  }

  contains(value) {
    let currentNode = this.head.nextNode;

    while (currentNode !== null) {
      if (currentNode.value === value) {
        return true;
      }

      currentNode = currentNode.nextNode;
    }

    return false;
  }

  find(value) {
    let currentIndex = 0;
    let currentNode = this.head.nextNode;

    while (currentNode !== null) {
      if (currentNode.value === value) {
        return currentIndex;
      }

      currentNode = currentNode.nextNode;
      currentIndex += 1;
    }

    return -1;
  }

  toString() {
    let rep = "";
    let currentNode = this.head.nextNode;

    while (currentNode !== null && currentNode.nextNode !== null) {
      rep += `( ${currentNode.value} ) -> `;
      currentNode = currentNode.nextNode;
    }
    rep += `( ${currentNode.value} )`;

    return rep;
  }
}

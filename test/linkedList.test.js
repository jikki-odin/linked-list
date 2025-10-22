import { describe, it, expect, beforeEach } from "vitest";

import { LinkedList } from "../src/linkedList.js";

describe("Linked List", () => {
  describe("append", () => {
    it("should add to an empty list", () => {
      const list = new LinkedList();
      list.append(1);

      const newHead = list.head.nextNode;
      const newTail = list.tail;

      expect(newHead).toEqual(newTail);
      expect(newHead.value).toBe(1);
    });

    it("should add to the end of a single-element list", () => {
      const list = new LinkedList();
      list.append(1);
      list.append(2);

      const newHead = list.head.nextNode;
      const newTail = list.tail;

      expect(newHead.value).toBe(1);
      expect(newTail.value).toBe(2);
    });

    it("should add to the end of a multi-element list", () => {
      const list = new LinkedList();
      list.append(1);
      list.append(2);
      list.append(3);

      const newHead = list.head.nextNode;
      const newTail = list.tail;

      expect(newHead.value).toBe(1);
      expect(newTail.value).toBe(3);
    });
  });

  describe("prepend", () => {
    it("should add to an empty list", () => {
      const list = new LinkedList();
      list.prepend(1);

      const newHead = list.head.nextNode;
      const newTail = list.tail;

      expect(newHead).toEqual(newTail);
      expect(newHead.value).toBe(1);
    });

    it("should add to the front of a single-element list", () => {
      const list = new LinkedList();
      list.prepend(1);
      list.prepend(2);

      const newHead = list.head.nextNode;
      const newTail = list.tail;

      expect(newHead.value).toBe(2);
      expect(newTail.value).toBe(1);
    });

    it("should add to the front of a multi-element list", () => {
      const list = new LinkedList();
      list.prepend(1);
      list.prepend(2);
      list.prepend(3);

      const newHead = list.head.nextNode;
      const newTail = list.tail;

      expect(newHead.value).toBe(3);
      expect(newTail.value).toBe(1);
    });
  });

  describe("insertAt", () => {
    describe("when the list is empty", () => {
      it("should add to an empty list at index 0", () => {
        const list = new LinkedList();

        list.insertAt(1, 0);

        expect(list.tail.value).toBe(1);
      });

      it("should not add to an index out of bounds", () => {
        const list = new LinkedList();

        expect(() => list.insertAt(1, 1)).toThrowError("index out of bounds");
      });
    });

    describe("when the list is not empty", () => {
      let list;

      beforeEach(() => {
        list = new LinkedList();
        list.append(1);
        list.append(2);
        list.append(3);
      });

      it("should add to the front for index 0", () => {
        list.insertAt(4, 0);

        expect(list.head.nextNode.value).toBe(4);
      });

      it("should add to the middle of the list when 0 < index < length", () => {
        list.insertAt(4, 1);
        expect(list.size === 4);
        expect(list.head.nextNode.value).toBe(1);
        expect(list.tail.value).toBe(3);
      });
    });
  });

  describe("size", () => {
    it("should be 0 for an empty list", () => {
      const list = new LinkedList();
      expect(list.size).toBe(0);
    });

    it("should increase using append", () => {
      const list = new LinkedList();
      list.append(1);

      expect(list.size).toBe(1);
    });

    it("should increase using prepend", () => {
      const list = new LinkedList();
      list.prepend(1);

      expect(list.size).toBe(1);
    });

    it("should increase using insertAt", () => {
      const list = new LinkedList();
      list.insertAt(1, 0);

      expect(list.size).toBe(1);
    });
  });

  describe("at", () => {
    let list;
    beforeEach(() => {
      list = new LinkedList();
      list.append(1);
      list.append(2);
      list.append(3);
    });

    it("should return the first element when index = 0", () => {
      const foundNode = list.at(0);
      expect(foundNode.value).toBe(1);
    });

    it("should return an interior element when 0 < index < length", () => {
      const foundNode = list.at(1);
      expect(foundNode.value).toBe(2);
    });

    it("should return an error if index is out of bounds", () => {
      expect(() => list.at(-1)).toThrowError("index out of bounds");
    });
  });

  describe("pop", () => {
    it("should remove elements from the end until empty", () => {
      const list = new LinkedList();
      list.append(1);
      list.append(2);
      list.append(3);

      let node = list.pop();
      expect(node.value).toBe(3);

      node = list.pop();
      expect(node.value).toBe(2);

      node = list.pop();
      expect(node.value).toBe(1);

      node = list.pop();
      expect(node).toBeNull();
    });
  });

  describe("contains", () => {
    let list;
    beforeEach(() => {
      list = new LinkedList();
      list.append(1);
      list.append(2);
      list.append(3);
    });

    it("should return true if value is within list", () => {
      expect(list.contains(2)).toBeTruthy();
    });

    it("should return false if value is not within list", () => {
      expect(list.contains(4)).toBeFalsy();
    });
  });

  describe("find", () => {
    let list;
    beforeEach(() => {
      list = new LinkedList();
      list.append(1);
      list.append(2);
      list.append(3);
    });

    it("should return index (0-based) if value is within list", () => {
      expect(list.find(2)).toBe(1);
    });

    it("should return -1 if value is not within list", () => {
      expect(list.find(4)).toBe(-1);
    });
  });

  describe("toString", () => {
    let list;
    beforeEach(() => {
      list = new LinkedList();
      list.append(1);
      list.append(2);
      list.append(3);
    });

    it("should correctly format the string output", () => {
      const expected = "( 1 ) -> ( 2 ) -> ( 3 )";

      expect(list.toString()).toEqual(expected);
    });
  });
});

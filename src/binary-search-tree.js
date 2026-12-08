import { Node } from "../extensions/list-tree.js";

export default class BinarySearchTree {
  constructor() {
    this.rootNode = null;
  }

  root() {
    return this.rootNode;
  }

  add(data) {
    const node = new Node(data);

    if (!this.rootNode) {
      this.rootNode = node;
      return;
    }

    let current = this.rootNode;

    while (true) {
      if (data < current.data) {
        if (!current.left) {
          current.left = node;
          return;
        }

        current = current.left;
      } else if (data > current.data) {
        if (!current.right) {
          current.right = node;
          return;
        }

        current = current.right;
      } else {
        // Одинаковые значения повторно не добавляем.
        return;
      }
    }
  }

  has(data) {
    return this.find(data) !== null;
  }

  find(data) {
    let current = this.rootNode;

    while (current) {
      if (data === current.data) {
        return current;
      }

      if (data < current.data) {
        current = current.left;
      } else {
        current = current.right;
      }
    }

    return null;
  }

  remove(data) {
    this.rootNode = this.removeNode(this.rootNode, data);
  }

  removeNode(node, data) {
    if (!node) {
      return null;
    }

    if (data < node.data) {
      node.left = this.removeNode(node.left, data);
      return node;
    }

    if (data > node.data) {
      node.right = this.removeNode(node.right, data);
      return node;
    }

    if (!node.left) {
      return node.right;
    }

    if (!node.right) {
      return node.left;
    }

    let successor = node.right;

    while (successor.left) {
      successor = successor.left;
    }

    node.data = successor.data;
    node.right = this.removeNode(node.right, successor.data);

    return node;
  }

  min() {
    if (!this.rootNode) {
      return undefined;
    }

    let current = this.rootNode;

    while (current.left) {
      current = current.left;
    }

    return current.data;
  }

  max() {
    if (!this.rootNode) {
      return undefined;
    }

    let current = this.rootNode;

    while (current.right) {
      current = current.right;
    }

    return current.data;
  }
}
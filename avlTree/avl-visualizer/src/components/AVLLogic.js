export class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
    this.height = 1;
  }
}

export class AVL {
  constructor(onRotate) {
    this.root = null;
    this.onRotate = onRotate;
  }

  height(n) {
    return n ? n.height : 0;
  }

  balance(n) {
    return n ? this.height(n.left) - this.height(n.right) : 0;
  }

  rightRotate(y, type) {
    this.onRotate?.(`Right Rotation (${type}) at node ${y.value}`);

    const x = y.left;
    const T2 = x.right;

    x.right = y;
    y.left = T2;

    y.height = Math.max(this.height(y.left), this.height(y.right)) + 1;
    x.height = Math.max(this.height(x.left), this.height(x.right)) + 1;

    return x;
  }

  leftRotate(x, type) {
    this.onRotate?.(`Left Rotation (${type}) at node ${x.value}`);

    const y = x.right;
    const T2 = y.left;

    y.left = x;
    x.right = T2;

    x.height = Math.max(this.height(x.left), this.height(x.right)) + 1;
    y.height = Math.max(this.height(y.left), this.height(y.right)) + 1;

    return y;
  }

  insertNode(node, value) {
    if (!node) return new Node(value);

    if (value < node.value)
      node.left = this.insertNode(node.left, value);
    else if (value > node.value)
      node.right = this.insertNode(node.right, value);
    else return node;

    node.height = Math.max(this.height(node.left), this.height(node.right)) + 1;
    const b = this.balance(node);

    if (b > 1 && value < node.left.value)
      return this.rightRotate(node, "LL");

    if (b < -1 && value > node.right.value)
      return this.leftRotate(node, "RR");

    if (b > 1 && value > node.left.value) {
      node.left = this.leftRotate(node.left, "LR – Step 1");
      return this.rightRotate(node, "LR – Step 2");
    }

    if (b < -1 && value < node.right.value) {
      node.right = this.rightRotate(node.right, "RL – Step 1");
      return this.leftRotate(node, "RL – Step 2");
    }

    return node;
  }

  insert(value) {
    this.root = this.insertNode(this.root, value);
  }

  minValue(node) {
    while (node.left) node = node.left;
    return node;
  }

  deleteNode(node, value) {
    if (!node) return node;

    if (value < node.value)
      node.left = this.deleteNode(node.left, value);
    else if (value > node.value)
      node.right = this.deleteNode(node.right, value);
    else {
      if (!node.left || !node.right)
        node = node.left || node.right;
      else {
        const temp = this.minValue(node.right);
        node.value = temp.value;
        node.right = this.deleteNode(node.right, temp.value);
      }
    }

    if (!node) return node;

    node.height = Math.max(this.height(node.left), this.height(node.right)) + 1;
    const b = this.balance(node);

    if (b > 1 && this.balance(node.left) >= 0)
      return this.rightRotate(node, "LL");

    if (b > 1 && this.balance(node.left) < 0) {
      node.left = this.leftRotate(node.left, "LR – Step 1");
      return this.rightRotate(node, "LR – Step 2");
    }

    if (b < -1 && this.balance(node.right) <= 0)
      return this.leftRotate(node, "RR");

    if (b < -1 && this.balance(node.right) > 0) {
      node.right = this.rightRotate(node.right, "RL – Step 1");
      return this.leftRotate(node, "RL – Step 2");
    }

    return node;
  }

  delete(value) {
    this.root = this.deleteNode(this.root, value);
  }

  clear() {
    this.root = null;
  }
}

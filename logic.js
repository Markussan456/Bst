export class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}
export class Bst {
  constructor() {
    this.root = null;
  }
  buildtree(array) {
    if (array.length === 0) return null;
    let sorted = array.sort((a, b) => a - b);
    let fullyfiltered = sorted.filter(
      (value, index, self) => self.indexOf(value) === index
    );
    let middleIndex = Math.floor(fullyfiltered.length / 2);
    let middleValue = fullyfiltered[middleIndex];
    const newnode = new Node(middleValue);

    newnode.left = this.buildtree(fullyfiltered.slice(0, middleIndex));
    newnode.right = this.buildtree(fullyfiltered.slice(middleIndex + 1));
    return newnode;
  }

  insertval(value) {
    const newNode = new Node(value);
    if (!this.root) {
      this.root = newNode;
      return;
    }

    let current = this.root;

    while (true) {
      if (newNode.value < current.value) {
        if (!current.left) {
          current.left = newNode;
          return;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = newNode;
          return;
        }
        current = current.right;
      }
    }
  }
  deleteVal(root, value) {
    if (root == null) return null;

    if (value < root.value) {
      root.left = this.deleteVal(root.left, value);
    } else if (value > root.value) {
      root.right = this.deleteVal(root.right, value);
    } else {
      // Case 1: No child
      if (root.left == null && root.right == null) {
        return null;
      }

      // Case 2: One child
      if (root.left == null) {
        return root.right;
      }
      if (root.right == null) {
        return root.left;
      }

      // Case 3: Two children
      const succ = this.getSucc(root.right); // smallest in right subtree
      root.value = succ.value;
      root.right = this.deleteVal(root.right, succ.value);
    }

    return root;
  }

  getSucc(node) {
    while (node.left !== null) node = node.left;
    return node;
  }
  findValue(root, value) {
    if (root === null) return false;

    if (value === root.value) return root;

    if (value < root.value) {
      return this.findValue(root.left, value);
    } else {
      return this.findValue(root.right, value);
    }
  }
  levelOrderForEach(root, callback) {
    if (root === null) return;

    let q = [root];

    while (q.length > 0) {
      let current = q.shift();

      callback(current);

      if (current.left) q.push(current.left);
      if (current.right) q.push(current.right);
    }
  }
  inordertraversal(root, arr = []) {
    if (root === null) return arr;

    this.inordertraversal(root.left, arr); // 1. Left
    arr.push(root.value);

    this.inordertraversal(root.right, arr); // 3. Right
    return arr;
  }
  preordertraversal(root, callback) {
    if (root === null) return;
    callback(root.value);
    this.preordertraversal(root.left, callback);
    this.preordertraversal(root.right, callback);
  }
  postordertraversal(root, callback) {
    if (root === null) return;
    this.postordertraversal(root.left, callback);
    this.postordertraversal(root.right, callback);
    callback(root.value);
  }
  collectnode(node) {
    console.log(node);
  }
  height(root, value) {
    const foundNode = this.findValue(root, value);
    if (!foundNode) return null; // value not found
    return this.heightofnode(foundNode); // return number instead of logging
  }

  heightofnode(node) {
    if (node === null) return -1;
    const leftHeight = this.heightofnode(node.left);
    const rightHeight = this.heightofnode(node.right);
    return 1 + Math.max(leftHeight, rightHeight);
  }
  depth(root, value) {
    if (root === null) return null;
    if (root.value === value) return 0;
    if (value < root.value) {
      let d = this.depth(root.left, value);
      if (d === null) return null;
      return d + 1;
    }
    if (value > root.value) {
      let d = this.depth(root.right, value);
      if (d === null) return null;
      return d + 1;
    }
  }
  isbalanced(root) {
    if (root === null) return true;
    let myleftsubtreeheight = this.heightofnode(root.left);
    let myrightsubtreeheight = this.heightofnode(root.right);
    if (Math.abs(myleftsubtreeheight - myrightsubtreeheight) > 1) {
      return false;
    }
    if (this.isbalanced(root.left) == false) {
      return false;
    }
    if (this.isbalanced(root.right) == false) {
      return false;
    }
    return true;
  }
  rebalance(root) {
    const values = this.inordertraversal(root);
    this.root = this.buildtree(values);
  }
}

import { Bst, Node } from "./logic.js";
const tree = new Bst();
tree.root = tree.buildtree([
  2, 3, 12, 3, 13, 1, 23, 12, 3, 123, 12, 3, 4, 4, 1, 24, 12, 4, 124, 12, 4, 12,
  4, 124,
]);
console.log(tree.isbalanced(tree.root));

tree.insertval(20);
tree.insertval(30);
tree.insertval(40);
tree.insertval(50);
console.log(tree.isbalanced(tree.root));
tree.rebalance(tree.root);
console.log(tree.isbalanced(tree.root));

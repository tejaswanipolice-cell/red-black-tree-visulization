
const RED = "RED";
const BLACK = "BLACK";

class Node {
    constructor(value) {
        this.value = value;
        this.color = RED;
        this.left = null;
        this.right = null;
        this.parent = null;
    }
}

class RedBlackTree {
    constructor() {
        this.NIL = new Node(null);
        this.NIL.color = BLACK;
        this.root = this.NIL;
    }

    search(value) {
        let node = this.root;

        while (node !== this.NIL) {
            if (value === node.value) return node;

            node = value < node.value
                ? node.left
                : node.right;
        }

        return this.NIL;
    }

    leftRotate(x) {
        const y = x.right;

        x.right = y.left;

        if (y.left !== this.NIL) {
            y.left.parent = x;
        }

        y.parent = x.parent;

        if (x.parent === null) {
            this.root = y;
        } else if (x === x.parent.left) {
            x.parent.left = y;
        } else {
            x.parent.right = y;
        }

        y.left = x;
        x.parent = y;
    }

    rightRotate(y) {
        const x = y.left;

        y.left = x.right;

        if (x.right !== this.NIL) {
            x.right.parent = y;
        }

        x.parent = y.parent;

        if (y.parent === null) {
            this.root = x;
        } else if (y === y.parent.right) {
            y.parent.right = x;
        } else {
            y.parent.left = x;
        }

        x.right = y;
        y.parent = x;
    }

    insert(value) {
        if (this.search(value) !== this.NIL) {
            return false;
        }

        const node = new Node(value);
        node.left = this.NIL;
        node.right = this.NIL;

        let parent = null;
        let current = this.root;

        while (current !== this.NIL) {
            parent = current;

            current = value < current.value
                ? current.left
                : current.right;
        }

        node.parent = parent;

        if (parent === null) {
            this.root = node;
        } else if (value < parent.value) {
            parent.left = node;
        } else {
            parent.right = node;
        }

        this.fixInsert(node);
        return true;
    }

    fixInsert(k) {
        while (
            k.parent !== null &&
            k.parent.color === RED
        ) {
            if (k.parent === k.parent.parent.left) {
                let uncle = k.parent.parent.right;

                if (uncle.color === RED) {
                    k.parent.color = BLACK;
                    uncle.color = BLACK;
                    k.parent.parent.color = RED;
                    k = k.parent.parent;
                } else {
                    if (k === k.parent.right) {
                        k = k.parent;
                        this.leftRotate(k);
                    }

                    k.parent.color = BLACK;
                    k.parent.parent.color = RED;
                    this.rightRotate(k.parent.parent);
                }
            } else {
                let uncle = k.parent.parent.left;

                if (uncle.color === RED) {
                    k.parent.color = BLACK;
                    uncle.color = BLACK;
                    k.parent.parent.color = RED;
                    k = k.parent.parent;
                } else {
                    if (k === k.parent.left) {
                        k = k.parent;
                        this.rightRotate(k);
                    }

                    k.parent.color = BLACK;
                    k.parent.parent.color = RED;
                    this.leftRotate(k.parent.parent);
                }
            }
        }

        this.root.color = BLACK;
    }

    minimum(node) {
        while (node.left !== this.NIL) {
            node = node.left;
        }
        return node;
    }

    transplant(u, v) {
        if (u.parent === null) {
            this.root = v;
        } else if (u === u.parent.left) {
            u.parent.left = v;
        } else {
            u.parent.right = v;
        }

        v.parent = u.parent;
    }

    delete(value) {
        const z = this.search(value);

        if (z === this.NIL) return false;

        let y = z;
        let originalColor = y.color;
        let x;

        if (z.left === this.NIL) {
            x = z.right;
            this.transplant(z, z.right);
        } else if (z.right === this.NIL) {
            x = z.left;
            this.transplant(z, z.left);
        } else {
            y = this.minimum(z.right);
            originalColor = y.color;
            x = y.right;

            if (y.parent === z) {
                x.parent = y;
            } else {
                this.transplant(y, y.right);
                y.right = z.right;
                y.right.parent = y;
            }

            this.transplant(z, y);
            y.left = z.left;
            y.left.parent = y;
            y.color = z.color;
        }

        if (originalColor === BLACK) {
            this.fixDelete(x);
        }

        return true;
    }

    fixDelete(x) {
        while (
            x !== this.root &&
            x.color === BLACK
        ) {
            if (x === x.parent.left) {
                let sibling = x.parent.right;

                if (sibling.color === RED) {
                    sibling.color = BLACK;
                    x.parent.color = RED;
                    this.leftRotate(x.parent);
                    sibling = x.parent.right;
                }

                if (
                    sibling.left.color === BLACK &&
                    sibling.right.color === BLACK
                ) {
                    sibling.color = RED;
                    x = x.parent;
                } else {
                    if (sibling.right.color === BLACK) {
                        sibling.left.color = BLACK;
                        sibling.color = RED;
                        this.rightRotate(sibling);
                        sibling = x.parent.right;
                    }

                    sibling.color = x.parent.color;
                    x.parent.color = BLACK;
                    sibling.right.color = BLACK;
                    this.leftRotate(x.parent);
                    x = this.root;
                }
            } else {
                let sibling = x.parent.left;

                if (sibling.color === RED) {
                    sibling.color = BLACK;
                    x.parent.color = RED;
                    this.rightRotate(x.parent);
                    sibling = x.parent.left;
                }

                if (
                    sibling.right.color === BLACK &&
                    sibling.left.color === BLACK
                ) {
                    sibling.color = RED;
                    x = x.parent;
                } else {
                    if (sibling.left.color === BLACK) {
                        sibling.right.color = BLACK;
                        sibling.color = RED;
                        this.leftRotate(sibling);
                        sibling = x.parent.left;
                    }

                    sibling.color = x.parent.color;
                    x.parent.color = BLACK;
                    sibling.left.color = BLACK;
                    this.rightRotate(x.parent);
                    x = this.root;
                }
            }
        }

        x.color = BLACK;
    }

    inorder(node = this.root, result = []) {
        if (node !== this.NIL) {
            this.inorder(node.left, result);
            result.push(node.value);
            this.inorder(node.right, result);
        }

        return result;
    }

    getNodes() {
        const nodes = [];

        const traverse = (node, depth, position) => {
            if (node === this.NIL) return;

            nodes.push({
                value: node.value,
                color: node.color,
                depth,
                position,
                parent: node.parent
                    ? node.parent.value
                    : null
            });

            traverse(node.left, depth + 1, position * 2);
            traverse(node.right, depth + 1, position * 2 + 1);
        };

        traverse(this.root, 0, 1);
        return nodes;
    }
}

const tree = new RedBlackTree();

const input = document.getElementById("nodeValue");
const treeContainer = document.getElementById("tree");
const message = document.getElementById("message");

function insertNode() {
    const value = Number(input.value);

    if (input.value.trim() === "" || !Number.isSafeInteger(value)) {
        message.textContent = "Enter a valid integer.";
        return;
    }

    if (tree.insert(value)) {
        message.textContent = `Inserted ${value} successfully!`;
    } else {
        message.textContent = `${value} already exists!`;
    }

    input.value = "";
    renderTree();
}

function deleteNode() {
    const value = Number(input.value);

    if (input.value.trim() === "" || !Number.isSafeInteger(value)) {
        message.textContent = "Enter a valid integer.";
        return;
    }

    if (tree.delete(value)) {
        message.textContent = `Deleted ${value} successfully!`;
    } else {
        message.textContent = `${value} not found!`;
    }

    input.value = "";
    renderTree();
}

function resetTree() {
    tree.root = tree.NIL;
    message.textContent = "Tree has been reset!";
    renderTree();
}

function renderTree() {
    if (tree.root === tree.NIL) {
        treeContainer.innerHTML =
            '<p class="empty">Tree is empty. Insert a node!</p>';

        document.getElementById("traversal").textContent =
            "Inorder Traversal: -";

        document.getElementById("properties").textContent =
            "Tree Properties: -";

        return;
    }

    const nodes = tree.getNodes();

    const levelCounts = {};
    nodes.forEach(n => {
        levelCounts[n.depth] =
            (levelCounts[n.depth] || 0) + 1;
    });

    const maxDepth = Math.max(...nodes.map(n => n.depth));
    const width = Math.max(700, Math.pow(2, maxDepth + 1) * 75);
    const height = (maxDepth + 1) * 100 + 40;

    const positions = new Map();

    nodes.forEach(n => {
        const x = width / 2 +
            (n.position - Math.pow(2, n.depth)) *
            (width / Math.pow(2, n.depth + 1));

        const y = 50 + n.depth * 100;

        positions.set(n.value, { x, y });
    });

    let svg = `
        <svg width="${width}" height="${height}"
             viewBox="0 0 ${width} ${height}">
    `;

    // Draw connecting edges
    nodes.forEach(n => {
        if (n.parent !== null) {
            const p = positions.get(n.parent);
            const c = positions.get(n.value);

            svg += `
                <line class="edge"
                    x1="${p.x}" y1="${p.y}"
                    x2="${c.x}" y2="${c.y}" />
            `;
        }
    });

    // Draw tree nodes
    nodes.forEach(n => {
        const p = positions.get(n.value);
        const fill = n.color === RED
            ? "#e53935"
            : "#222222";

        svg += `
            <g class="node">
                <circle
                    cx="${p.x}"
                    cy="${p.y}"
                    r="24"
                    fill="${fill}"
                />
                <text
                    x="${p.x}"
                    y="${p.y}"
                >${n.value}</text>
            </g>
        `;
    });

    svg += "</svg>";

    treeContainer.innerHTML = svg;

    document.getElementById("traversal").textContent =
        "Inorder Traversal: " + tree.inorder().join(" → ");

    document.getElementById("properties").textContent =
        `Total Nodes: ${nodes.length} | Root Color: ${tree.root.color} | Root: ${tree.root.value}`;
}

renderTree();

// Allow Enter key to insert
input.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        insertNode();
    }
});

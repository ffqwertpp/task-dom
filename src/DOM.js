export function appendToBody(tag, content, count) {
    for (let i = 0; i < count; i += 1) {
        const element = document.createElement(tag);
        element.textContent = content;
        document.body.append(element);
    }
}

export function generateTree(childrenCount, level) {
    function buildNode(currentLevel) {
        if (currentLevel > level) {
            return null;
        }

        const div = document.createElement('div');
        div.classList.add(`item_${currentLevel}`);

        if (currentLevel < level) {
            for (let i = 0; i < childrenCount; i += 1) {
                const child = buildNode(currentLevel + 1);
                if (child) {
                    div.append(child);
                }
            }
        }

        return div;
    }

    return buildNode(1);
}

export function replaceNodes() {
    const tree = generateTree(2, 3);
    if (!tree) {
        return null;
    }

    const levelTwoNodes = tree.querySelectorAll('.item_2');

    levelTwoNodes.forEach((oldNode) => {
        const section = document.createElement('section');
        section.className = oldNode.className;

        while (oldNode.firstChild) {
            section.append(oldNode.firstChild);
        }

        oldNode.replaceWith(section);
    });

    return tree;
}

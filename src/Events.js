export function createButton() {
    const btn = document.createElement('button');
    btn.textContent = 'Удали меня';
    btn.addEventListener('click', function () {
        this.remove();
    });
    document.body.appendChild(btn);
}

export function createArrList(arr) {
    const ul = document.createElement('ul');
    arr.forEach(text => {
        const li = document.createElement('li');
        li.textContent = text;
        li.addEventListener('mouseover', function () {
            this.title = this.textContent;
        });
        ul.appendChild(li);
    });
    document.body.appendChild(ul);
}

export function createLink() {
    const link = document.createElement('a');
    link.href = 'https://tensor.ru/';
    link.textContent = 'tensor';

    let isFirstClick = true;
    link.addEventListener('click', function (e) {
        if (isFirstClick) {
            e.preventDefault();
            this.textContent += ' ' + this.href;
            isFirstClick = false;
        }
    });
    document.body.appendChild(link);
}

export function createList() {
    const ul = document.createElement('ul');
    const li = document.createElement('li');
    li.textContent = 'Пункт';
    ul.appendChild(li);

    const btn = document.createElement('button');
    btn.textContent = 'Добавить пункт';

    ul.addEventListener('click', function (e) {
        if (e.target.tagName === 'LI') {
            e.target.textContent += '!';
        }
    });

    btn.addEventListener('click', function () {
        const newLi = document.createElement('li');
        newLi.textContent = 'Пункт';
        ul.appendChild(newLi);
    });

    document.body.appendChild(ul);
    document.body.appendChild(btn);
}
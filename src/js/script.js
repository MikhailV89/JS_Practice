
// 1) Створити два класи: TextBlock і ToggleButton.
//
//     TextBlock показує на сторінці текст Hello world! і кнопку Hide.
//
//     При натисканні на кнопку текст зникає, а назва кнопки змінюється на Show.
//     При повторному натисканні текст знову з'являється, а кнопка змінюється на Hide.

class ToggleButton {
    constructor(onClick) {
        this.onClick = onClick;
        this.isVisible = true;
    }

    render(parent) {
        this.button = document.createElement('button')
        this.button.classList.add('toggle-btn')
        this.button.textContent =  'Hide'

        this.button.addEventListener('click', () => {
            this.isVisible = !this.isVisible;
            if (this.isVisible) {
                this.button.textContent =  'Hide'
            } else {
                this.button.textContent = 'Show'
            }
            this.onClick(this.isVisible);


        });
        parent.append(this.button);
    }
}

class TextBlock {
    constructor(text) {
        this.text = text;
        this.span = null;
        this.btn = null;
    }

    render(parent) {
        const container = document.createElement('div')
        container.classList.add('container')

        this.span = document.createElement('span')
        this.span.textContent = this.text

        this.btn = new ToggleButton((isVisible)=>{
            if (isVisible) {
                this.span.style.display = 'inline';
            } else {
                this.span.style.display = 'none';
            }
        })
        container.append(this.span)
        this.btn.render(container)
        parent.append(container)
    }
}

const block = new TextBlock('Hello world!');
block.render(document.body);

// 2) Створити два класи: ColorPicker і ColorButton.
//
//     ColorPicker показує на сторінці великий прямокутник і три кнопки: Red, Green, Blue.
//
//     При натисканні на кнопку прямокутник зафарбовується у відповідний колір.

    class ColorButton {
    constructor(color, onClick) {
        this.color = color;
        this.onClick = onClick
    }

    render(parent) {
        const button = document.createElement('button');
        button.textContent = this.color;
        button.classList.add('btn')

        button.addEventListener('click', ()=>{
            this.onClick(this.color);
        })
        parent.append(button);
    }
}

class ColorPicker {
    constructor() {
        this.rectangle = null
    }

    render(parent) {
        const container = document.createElement('div');
        container.classList.add('color-picker');

        this.rectangle = document.createElement('div')
        this.rectangle.classList.add('rectangle');

        const colors = ['Red', 'Green', 'Blue'];

        container.append(this.rectangle);

        for (let i = 0; i < colors.length; i++) {
            const button = new ColorButton(colors[i], (color) => {
                this.rectangle.style.backgroundColor = color;
            });

            button.render(container);
        }
        parent.append(container);

    }
}

const picker = new ColorPicker();
picker.render(document.body);

// 3) Створити два класи: ButtonGroup і Button.
//
// На сторінці відображається заголовок Clicked: None і п'ять кнопок.
//
// При натисканні на будь-яку кнопку заголовок змінюється й показує назву натиснутої кнопки

// class Button {
//     constructor(title, onClick) {
//         this.title = title;
//         this.onClick = onClick
//     }
//
//     render(parent) {
//         const button = document.createElement('button');
//         button.textContent = this.title
//
//         button.addEventListener('click', ()=>{
//             this.onClick(this.title);
//         })
//         parent.append(button);
//     }
// }
//
// class ButtonGroup {
//     constructor(buttonCount) {
//         this.buttonCount = buttonCount
//         this.title = null
//     }
//
//     render(parent) {
//         const container = document.createElement('div');
//         this.title = document.createElement('h2')
//         this.title.textContent = `Clicked: None`
//
//         container.append(this.title);
//
//         for (let i = 0; i < this.buttonCount; i++) {
//             const title = `Button ${i + 1}`
//             const btn = new Button(title, (buttonTitle)=>{
//                 this.title.textContent = `Clicked: ${buttonTitle}`
//             })
//             btn.render(container);
//         }
//         parent.append(container);
//     }
// }
//
// const group = new ButtonGroup(5);
// group.render(document.body);

// 4) по натисканню на картку категорії показати її підкатегорії/товари
//
// 5) по натисканню на категорію в CategoryPath показати її підкатегорії/товари


// додаткові дз, в яких є такі самі проблеми, які в тебе виникли в 5му завданні:
//
//     6) На сторінці відображається заголовок "Clicked: None" і дві групи по три кнопки.
//
//     Клас ButtonPanel відповідає за відображення заголовка та груп кнопок. Клас ButtonGroup - за відображення кнопок своєї групи.
//
//     При натисканні на будь-яку кнопку заголовок змінюється й показує назву натиснутої кнопки.
//
//     class Button {
//         constructor(title, onClick) {
//             this.title = title;
//             this.onClick = onClick
//         }
//
//         render(parent) {
//             const button = document.createElement('button');
//             button.textContent = this.title
//
//             button.addEventListener('click', ()=>{
//                 this.onClick(this.title);
//             })
//             parent.append(button);
//         }
// }
//
// class ButtonGroup {
//     constructor(items, onClick) {
//         this.items = items;
//         this.onClick = onClick;
//     }
//
//     render(parent) {
//         for (let i = 0; i < this.items.length; i++) {
//             const button = new Button(this.items[i], (title) => {
//                 this.onClick(title);
//             })
//             button.render(parent);
//         }
//     }
// }
//
// class ButtonPanel {
//     constructor(groups) {
//         this.groups = groups;
//     }
//
//     render(parent) {
//         this.title = document.createElement('h2');
//         this.title.textContent = 'Clicked: None';
//
//         parent.append(this.title);
//
//         for (let i = 0; i < this.groups.length; i++) {
//             const group = new ButtonGroup(this.groups[i], (title)=>{
//                 this.title.textContent = `Clicked: ${title}`;
//             })
//             group.render(parent);
//         }
//     }
// }
//
// const panel = new ButtonPanel([
//     ['Button 1', 'Button 2', 'Button 3'],
//     ['Button 4', 'Button 5', 'Button 6']
// ]);
//
// panel.render(document.body);

// // 7) На сторінці відображається заголовок "Selected ID: None" і список кнопок.
// //
// //     На кожній кнопці відображається назва відповідного елемента.
// //
// //     При натисканні на кнопку заголовок змінюється й показує ID елемента, якому відповідає натиснута кнопка.
//
//     class Button {
//     constructor(title, onClick) {
//         this.title = title;
//         this.onClick = onClick;
//     }
//
//     render(parent) {
//         const button = document.createElement('button');
//         button.textContent = this.title;
//
//         button.addEventListener('click', ()=>{
//             this.onClick()
//         })
//
//         parent.append(button)
//     }
// }
//
// class ButtonGroup {
//     constructor(items) {
//         this.items = items;
//     }
//
//     render(parent) {
//         this.title = document.createElement('h2');
//         this.title.textContent = 'Selected ID: None';
//
//         parent.append(this.title);
//
//         for (let i = 0; i < this.items.length; i++) {
//             const item = this.items[i];
//
//             const button = new Button(item.title, ()=>{
//                 this.selectedId = item.id;
//                 this.title.textContent = `Selected ID: ${this.selectedId}`;
//             })
//             button.render(parent);
//
//         }
//     }
// }
//
// const group = new ButtonGroup([
//     { id: 12, title: 'Apple' },
//     { id: 25, title: 'Banana' },
//     { id: 38, title: 'Apple' },
//     { id: 42, title: 'Orange' },
//     { id: 57, title: 'Banana' }
// ]);
//
// group.render(document.body);



// 9) зробити ізольоване завдання, яке містить таку саму проблему:
//
//     На сторінці відображається заголовок "Clicked: None" і дві групи по три кнопки.
//
//     Клас ButtonPanel відповідає за відображення заголовка та груп кнопок. Клас ButtonGroup - за відображення назви групи і кнопок своєї групи.
//
//     При натисканні на групу заголовок змінюється і показує назву натиснутої групи.
//     При натисканні на будь-яку кнопку заголовок змінюється й показує назву натиснутої кнопки.

    class Button {
        constructor(title, onClick) {
            this.title = title;
            this.onClick = onClick
        }

        render(parent) {
            const button = document.createElement('button');
            button.textContent = this.title;

            button.addEventListener('click', (event)=>{
                event.stopPropagation();
                this.onClick(this.title)
            })

            parent.append(button)
        }
}

class ButtonGroup {
    constructor(title,items, onClick) {
        this.title = title;
        this.items = items;
        this.onClick = onClick;
    }

    render(parent) {

        const container = document.createElement('div');

        const title = document.createElement('h2');
        title.textContent = this.title;

        container.append(title)

        container.addEventListener('click', ()=>{
            this.onClick(this.title)
        })

        for (let i = 0; i < this.items.length; i++) {
            const button = new Button(this.items[i], (title) => {
                this.onClick(title);
            })
            button.render(container);
        }
        parent.append(container)
    }
}

class ButtonPanel {
    constructor(groups) {
        this.groups = groups;
    }

    render(parent) {
        const wrapper = document.createElement('div');

        const mainTitle = document.createElement('h1');
        mainTitle.textContent = 'Clicked: None';

        wrapper.append(mainTitle);

        for (let i = 0; i < this.groups.length; i++) {
            const  group = new ButtonGroup(this.groups[i].title, this.groups[i].buttons, (title)=>{
                mainTitle.textContent = `Clicked: ${title}`
            })
            group.render(wrapper);
        }
        parent.append(wrapper);
    }
}

const panel = new ButtonPanel([
    {
        title: 'Group 1',
        buttons: ['Button 1', 'Button 2', 'Button 3']
    },
    {
        title: 'Group 2',
        buttons: ['Button 4', 'Button 5', 'Button 6']
    }
]);

panel.render(document.body);

let book = {
    title: 'Захар Беркут',
    author: 'Іван Франко',
    year: 1883,
    genre: 'Історична повість',
    pages: 240,
    getInfo: function() {
        return `Назва книги: ${this.title}, автор: ${this.author}, рік: ${this.year}, кількість сторінок: ${this.pages}`;
    }
};

console.log(book.getInfo());
book.publisher = 'Видавництво Старого Лева';
console.log(`Видавництво: ${book.publisher}`);

delete book.genre;
console.log('genre' in book); // перевірка наявності

book.author = {
    firstName: 'Іван',
    lastName: 'Франко',
    birthYear: 1856,
    nationality: 'Українець'
};

book.getAuthorInfo = function() {
    return `Автор: ${this.author.firstName} ${this.author.lastName}, народився в ${this.author.birthYear}, національність: ${this.author.nationality}`;
};

console.log(book.getAuthorInfo());

console.log('--- Перебір властивостей ---');
for (let key in book) {
    console.log(`${key}: ${book[key]}`);
}

console.log('Ключі:', Object.keys(book));
console.log('Значення:', Object.values(book));

let newBook = { ...book }; // копія через оператор поширення
newBook.title = 'Перехресні стежки';
newBook.year = 1900;

console.log('Оригінал:', book);
console.log('Копія:', newBook);

book.isModern = function() {
    return this.year > 2000 ? 'Ця книга є сучасною.' : 'Ця книга не є сучасною.';
};

console.log(book.isModern());
const apiLink = "https://matthew-dean-brown.github.io/lifechoices_api/"
const today = new Date("2026-12-01");

async function getData() {
    try{
        const response = await fetch(apiLink);

        if(!response.ok){
            throw new Error("Unable to fetch resources.");
        }

        const data = await response.json();

        const books = data.books;
        const members = data.members;
        const loans = data.loans;


// TODO: Create an empty array and use forEach() and push() to fill it with { title, genre } objects from the books

const titlesAndGenres = [];

books.forEach(book => {
titlesAndGenres.push({
    title: book.title,
    genre: book.genre
    });
});
console.log(titlesAndGenres);

// TODO: Use map() to build an array of member full names

const memberNames = members.map(member => `${member.firstName} ${member.lastName}`);

console.log(memberNames);

// TODO: Build an array of all the genres, with no duplicates

const genres = [];

books.forEach(book => {
    if(!genres.includes(book.genre)){
        genres.push(book.genre);
    }
});

console.log(genres);

// TODO: Build an array of the books that are out of stock (available is 0)

const outOfStock = [];

books.forEach(book => {
    if(book.available === 0){
        outOfStock.push(book);
    }
});

console.log(outOfStock);

// TODO: Build an array of overdue loans: not yet returned and due before today

const overdueLoans = [];

loans.forEach(loan => {
    if(loan.returned === null && new Date(loan.due) < today){
        overdueLoans.push(loan);
    }
});

console.log(overdueLoans);

// TODO: Combine the members and loans to build an array of { name, totalLoans } objects

const memberTotals = [];

members.forEach(member => {
    const theirLoans = loans.filter(loan => loan.memberId === member.id);

memberTotals.push({
    name: `${member.firstName} ${member.lastName}`,
    totalLoans: theirLoans.length
    });
});

console.log(memberTotals);

// BONUS TODO: Use template literals to display one of your arrays as an HTML list on a web page

let itemList = "";

memberTotals.forEach(item => {
    itemList = itemList + `<li>${item.name}: ${item.totalLoans} loans</li>`;
    });

document.getElementById("output").innerHTML = `
    <h2>Total loans per member</h2>
        <ul>${listItems}</ul>
    `;
    }
    catch(error){
        console.error("Error! The code is not functioning as intended.", error.message);
    }
}

getData();
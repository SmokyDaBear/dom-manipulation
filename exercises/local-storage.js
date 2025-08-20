/**
 * LOCAL STORAGE AND DOM MANIPULATION
 * In this task you will write some functions to let the browser save
 * some of your actions results and retrieve them when the page is reloaded.
 * You will be working with the localStorage.
 * Make sure to read the following exercise-info file/files before you start
 * * 03 LocalStorage.md
 * * 04 EventDelegation.md
 * Local Storage might be shortened to "LS" in the comments beneath.
 * @requirement
 * Event delegation MUST be used
 */

/**
 * @task
 * Implement the 'click' event that solves several tasks by the item click:
 * * If the item is NOT in favorites LS and has white background color
 * * * Changes the color of the box to red
 * * * Add the item's id to the local storage
 * * Else if the box is in favorites LS and has white red color
 * * * Changes the color of the box to white
 * * * Add the item's id to the local storage
 * * Make all the items that are listed in the favorites LS save the red background color when the page is reloaded
 */

/**
 * @hint
 * Here is a plan of how you can structure your code. You can follow it or choose your own way to go
 * * Select the container that holds all the items
 * * Create a function that sets the background to be red for the item with an id listed in favorites LS
 * * Run this function
 * * Create a function that adds an id to favorites LS by id passed as an argument
 * * Create a function that deletes an id from favorites LS by id passed as an argument
 * * Create a callback function that updates the element background color and does the
 * * /~/ action with the item's id depending on if it is in LS or not. The function should
 * * /~/ do that to a specific item that has a specific class value
 * * add the event listener to the container, pass the callback.
 */

// Your code goes here...

//create reference to container:
const containerClass = ".cardsContainer";
const toggleClass = "red";
const container = document.querySelector(containerClass);

//get favorites from local storage:

function loadFaves(favesStorage) {
  if (favesStorage) {
    const validIds = Array.from(container.children).map((child) => child.id);
    for (let i of favesStorage) {
      if (!validIds.includes(i)) {
        console.error(
          `No item found with id "${i}" from localStorage "favorites". `
        );
        continue;
      }
      favorites.add(i);
      document.getElementById(i).classList.add(toggleClass);
    }
  }
}
let favorites = new Set();
//Attempt to parse raw content, failing continues without crashing the code.
try {
  const favesStorageRaw = localStorage.getItem("favorites");
  //create the live favorites Set from stored data and add "red" class
  loadFaves(JSON.parse(favesStorageRaw));
} catch {
  console.error(
    'Local Storage: "favorites" invalid JSON format. Ignoring stored value'
  );
}

//Delegated Click Event ONLY on child elements of the container
const colorize = (e) => {
  const target = e.target;
  if (target.classList.contains(toggleClass)) {
    target.classList.remove(toggleClass);
    favorites.delete(target.id);
  } else if (target !== container) {
    target.classList.add(toggleClass);
    favorites.add(target.id);
  }
  localStorage.setItem("favorites", JSON.stringify(Array.from(favorites)));
};
//Add event listener for colorize function
container.addEventListener("click", colorize);

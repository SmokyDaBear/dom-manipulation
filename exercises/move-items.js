/**
 * SORTING NODES WITHIN A CONTAINER
 * Please, make sure to read the following files in the exercises-info folder before you start
 * * 01 SelectNodes.md
 */

/**
 * @task
 * Select all elements that have class of "item" as a NodeList.
 * Store them in the allItems variable
 * Example: const allItems = <Your code>;
 */

// Your code goes here...
const itemClass = ".item";
const allItems = document.querySelectorAll(itemClass);

/**
 * @task
 * Select the main container by the id of "main"
 * Store it in the main constant
 * Example: const main = <Your code>
 * */

// Your code goes here
const mainId = "main";
const main = document.getElementById(mainId);

/**
 * @task
 * Select the favorites container by id of "favs"
 * Store it in the favs constant
 * Example: const favs = <Your code>;
 */

// Your code goes here
const favsClass = "favs";
const favs = document.getElementById(favsClass);

/**
 * @task
 * Create the updateCollections(id, direction) function that follows the list of requirements:
 * Takes an argument of the item id (number)
 * Take an argument of direction as a string value of 'toMain' or 'toFavs'
 * Moves the element from the current parent to the new parent (from main to favs or vice versa)
 * Changes the icon of the element: fa-heart-circle-plus for main, fa-heart-crack for favs items.
 */

// Your code goes here

const updateCollections = (id, direction) => {
  const element = document.getElementById(id);
  const mainHeart = "fa-heart-circle-plus";
  const favHeart = "fa-heart-crack";
  const child = element.firstElementChild;
  if (direction === "toFavs") {
    favs.appendChild(element);
    child.classList.replace(mainHeart, favHeart);
  } else if (direction === "toMain") {
    main.appendChild(element);
    child.classList.replace(favHeart, mainHeart);
  }
};
// Is it a good idea to pass in the curParent variable of the element instead of using a plaintext input?
//That seems more efficient.
const updateCollectionsAnotherWay = (element, parent) => {
  const mainHeart = "fa-heart-circle-plus";
  const favHeart = "fa-heart-crack";
  const child = element.firstElementChild;
  if (parent === main) {
    favs.appendChild(element);
    child.classList.replace(mainHeart, favHeart);
  } else if (parent === favs) {
    main.appendChild(element);
    child.classList.replace(favHeart, mainHeart);
  }
};

/**
 * @task
 * Iterate through the every item in allItems NodeList and apply the
 * addEventListener click event to each item.
 * The item click must execute/call the following:
 * * Get the current item's parent id ('main' or 'favs')
 * * Get the current item id (a number value)
 * * Set the direction constant to be equal to 'toFavs' or 'toMain', based off the current location
 * * The direction means the collection to move the item into, when the item is clicked
 * * If the correct item's location is the parent of id 'main' -> the direction is 'toFavs'
 * * If the correct item's location is the parent of id 'favs' -> the direction is 'toMain'
 * * Make the updateCollections function call, assign the item Id and the direction defined above
 */

// Your code goes here...

for (const div of allItems) {
  div.addEventListener("click", function () {
    const id = div.id;
    let curParent = div.parentElement === main ? "toFavs" : "toMain";
    updateCollections(id, curParent);
  });

  //I feel like this is better but let me know if I'm wrong:
  // div.addEventListener("click", function () {
  //   updateCollectionsAnotherWay(div, div.parentElement);
  // });
}

const showLoader = () => {
    document.getElementById("loader").classList.remove("hidden")
}
const hideLoader = () => {
    document.getElementById("loader").classList.add("hidden")
}

const loadCategory = () => {
    return fetch("https://openapi.programming-hero.com/api/peddy/categories")
        .then((res) => res.json())
        .then((data) => {
            displayCategory(data.categories)
        })
}
let allPets = [];
const loadAnimal = () => {
    return fetch("https://openapi.programming-hero.com/api/peddy/pets")
        .then((res) => res.json())
        .then((data) => {
            allPets = data.pets
            displayAnimal(data.pets)
        })
}


const removeActiveClass = () => {
    const buttons = document.getElementsByClassName("btn-category")
    for (let btn of buttons) {
        btn.classList.remove("active")
    }

}

const loadAnimalByCategory = (category) => {
    fetch(`https://openapi.programming-hero.com/api/peddy/category/${category}`)
        .then((res) => res.json())
        .then((data) => {
            removeActiveClass()
            const activeBtn = document.getElementById(`btn-${category}`)
            activeBtn.classList.add("active")
            displayAnimal(data.data)



        })
}

const loadDetails = (id, type) => {
    fetch(`https://openapi.programming-hero.com/api/peddy/pet/${id}`)
        .then((res) => res.json())
        .then((data) => dispayDetails(data.petData, type))
}



function displayCategory(categories) {
    const btnSection = document.getElementById("btn-section")
    btnSection.innerHTML = "";
    categories.forEach(item => {
        const btnContainer = document.createElement("div")
        btnContainer.innerHTML = `
        <button onclick="loadAnimalByCategory('${item.category}')" id="btn-${item.category}" class="btn-category  btn px-10  my-10 h-[100px]  w-[300px] text-2xl font-bold text-[#131313]">
        <img class="w-15 h-12" src="${item.category_icon}" />
        ${item.category}
        </button>
        `
        btnSection.append(btnContainer)


        // const image = document.createElement("img")
        // const button = document.createElement("button")
        // image.src = item.category_icon
        // button.innerText = item.category
        // button.classList = "btn px-10  my-10 h-[100px]  w-[300px] text-2xl font-bold text-[#131313]"
        // image.classList = "w-15 h-12"
        // button.appendChild(image)
        // btnSection.append(button)
    });
}

function displayAnimal(pets) {
    const petsContainer = document.getElementById("pets-container")
    petsContainer.innerHTML = ""
    if (pets.length === 0) {
        petsContainer.classList.remove("grid")
        petsContainer.innerHTML = `
       <div class="flex flex-col text-center items-center">
        <img src="images/error.webp"/>
        <h1 class="font-bold text-[#131313] text-2xl">No Information Available</h1>
        <p class="text-[rgba(19,19,19,0.7)]">It is a long established fact that a reader will be distracted by the readable content of a page when looking at 
        its layout. The point of using Lorem Ipsum is that it has a.</p>
       </div>
        `
        return;
    }
    else {
        petsContainer.classList.add("grid")
        pets.forEach(pet => {
            const card = document.createElement("div");
            card.innerHTML = `
        <div class="p-3 border rounded-lg">
        <img class="w-[300px] h-[200px] object-cover rounded-lg pb-3" src="${pet.image}" />
        <p class="font-bold text-xl">${pet.pet_name}</p>

           <div class="space-y-2 text-gray-600 mt-2 border-b pb-3 ">
                <p>Breed: ${pet.breed}</p>
                <p>Birth: ${pet.date_of_birth}</p>
                <p>Gender: ${pet.gender}</p>
                <p>Price: ${pet.price}$</p>
            </div>
            <div class="flex justify-between pt-3">
                <button onclick="loadDetails(${pet.petId},'Like')" class=" btn border rounded-lg p-2 "><img class="h-6 w-6" src="${`https://img.icons8.com/?size=96&id=u8MTpAq972MG&format=png`}"/></button>
                <button  onclick="likeButton(this)" class=" btn border rounded-lg p-2 text-[#0E7A81] font-bold">Adopt</button>
                <button onclick="loadDetails(${pet.petId},'Details')" class=" btn border rounded-lg p-2 text-[#0E7A81] font-bold">Details</button>
            </div>

        </div>
        `
            petsContainer.append(card)
        })

    }

}

function dispayDetails(petData, type) {
    const detailscontainer = document.getElementById("detail")
    const adpotBox = document.getElementById("adpot-box")

    if (type === 'Details') {
        detailscontainer.innerHTML = `
        <div class="p-0">
            <img 
                src="${petData.image}" 
                class="w-full h-[250px] object-cover rounded-lg"
            />
            <h2 class="font-bold text-2xl mt-4">
                ${petData.pet_name}
            </h2>
            <div class="grid grid-cols-2 gap-y-3 mt-4 text-gray-600">
                <p>
                    Breed: ${petData.breed}
                </p>
                <p>
                    Birth: ${petData.date_of_birth}
                </p>
                <p>
                    Gender: ${petData.gender}
                </p>
                <p>
                    Price: ${petData.price}$
                </p>
                <p>
                    Vaccinated status: ${petData.vaccinated_status}
                </p>
            </div>
            <div class="border-t mt-4 pt-4">
                <h3 class="font-bold text-lg mb-2">
                    Details Information
                </h3>
                <p class="text-gray-600 leading-6">
                    ${petData.pet_details}
                </p>
            </div>
            <!-- Cancel -->
            <div class="mt-5">
                <button 
                    onclick="document.getElementById('details_modal').checked = false"
                    class="btn w-full bg-[#dff7f7] text-[#0E7A81] border-0"
                >
                    Cancel
                </button>
            </div>
        </div>
    `;
        document.getElementById("details_modal").checked = true;
    }
    else if (type === 'Like') {
        const adoptCard = document.createElement("div")
        adoptCard.innerHTML = `
        <img class="w-[100px] h-[100px] object-cover" src="${petData.image}"/>
        `
        adpotBox.append(adoptCard)
        document.getElementById("details_modal").checked = false;

    }

}

function likeButton(button) {
    const adoptMessage = document.getElementById("adopt-message")
    let count = 3;
    adoptMessage.innerHTML = `
    <div class="text-center items-center">
        <h1 class="text-5xl text-[red] font-semibold pb-3">Congrates 🎉</h1>
    <p class="text-2xl text-[black] pb-3">Your adoption process is start</p>
    <p id="count" class="text-5xl text-[red] font-bold">${count}</p>
    </div>
    `;
    document.getElementById("adopt_modal").checked = true;
    const timer = setInterval(() => {
        count--;
        document.getElementById("count").innerText = count;

        if (count === 0) {
            clearInterval(timer);
            document.getElementById("adopt_modal").checked = false;
        }
    }, 1000)

    button.disabled = true;
    button.classList.add("opacity-50", "cursor-not-allowed");

}

function sortedByPrice() {
    const sortedPrice = [...allPets].sort((a, b) => a.price - b.price)
    displayAnimal(sortedPrice)

}


showLoader();
Promise.all([
    loadCategory(),
    loadAnimal()
]).then(() => {
    hideLoader();
})


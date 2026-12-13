chooseTheme();

loadData();

function chooseTheme() {
    let themeSelect = document.getElementById("themesMenu");
    let theme = "green-mode";
    console.log(localStorage.getItem("theme"));
    console.log(window.matchMedia("(prefers-color-scheme: dark)").matches)

    if (localStorage.getItem("theme")) {
        theme = localStorage.getItem("theme");
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        //OS theme setting detected as dark
        console.log("dark");
        theme = "dark-mode";
    }

    //set document with a `data-theme` attribute
    if (theme != null) {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);

        themeSelect.value = theme;
    }   
}

async function loadData() {
    let talksData = {};
    let talksSection = document.getElementById("from-others").getElementsByClassName("grid")[0];
    try {
        const response = await fetch("../jsons/talks.json");
        talksData = await response.json();
    } catch(error) {
        talksData = {};
    }

    let beyondData = {};
    let beyondSection = document.getElementById("beyond").getElementsByClassName("grid")[0];
    try {
        const response = await fetch("../jsons/beyond.json");
        beyondData = await response.json();
    } catch(error) {
        beyondData = {};
    }

    let developedData = {};
    let developedSection = document.getElementById("developed").getElementsByClassName("grid")[0];
    try {
        const response = await fetch("../jsons/developed.json");
        developedData = await response.json();
    } catch(error) {
        developedData = {};
    }

    let tinesImages = {};
    let tinesSection = document.getElementById("during").getElementsByClassName("imageCol");
    try {
        const response = await fetch("../jsons/tinesImages.json");
        tinesImages = await response.json();
    } catch(error) {
        tinesImages = {};
    }

    let goalsData = {};
    try {
        const response = await fetch("../jsons/goals.json");
        goalsData = await response.json();
    } catch(error) {
        goalsData = {};
    }

    let resourcesData = {};
    try {
        const response = await fetch("../jsons/resources.json");
        resourcesData = await response.json();
    } catch(error) {
        resourcesData = {};
    }

    fillOutGrid(talksData, talksSection, "talk");
    fillOutGrid(beyondData, beyondSection, "beyond");
    fillOutGrid(developedData, developedSection, "developed");

    fillOutImages(tinesImages, tinesSection);

    fillOutGoals(goalsData);
    fillOutResources(resourcesData);
}

function fillOutGrid(data, section, type) {
    //main bits
    const contentList = Object.keys(data).includes("content") ? data.content : ["No content found"];
    const numCells = contentList.length;
    // console.log(numCells);

    const numRows = Math.ceil(numCells/2);

    if (numCells == 1 && contentList[0] == "No content found") { //if there isn't any content
        console.log("error: no content found");
        section.innerHTML = "<p><b>Error</b>: " + contentList[0] + "</p>";
    } else {
        for (let i = 0; i<numRows; i++) { //make rows
            section.innerHTML = section.innerHTML + "<div class=\"row\"></div>";
        }

        let currentRow = section.getElementsByClassName("row")[0];
        
        for (let i = 0; i<numCells; i++) { //put each cell in (2 per row)
            let current = contentList[i];

            let name = Object.keys(current).includes("name") && current.name.length > 0 ? current.name : "Couldn't load name";
            let topic = Object.keys(current).includes("topic") ? current.topic : "";
            let descriptionPars = Object.keys(current).includes("description") && current.description.length > 0 && current.description[0].length > 0 ? current.description : ["Couldn't load description"];
            let image = Object.keys(current).includes("image") && current.image.length > 0 ? current.image : "./assets/images/placeholder.png";
            let linkInc = Object.keys(current).includes("link") && current.link.length > 0;
            let link;
            let footnotesList = Object.keys(current).includes("footnotes") ? current.footnotes : [""];

            if (linkInc) {
                link = current.link;
            }

            let startOfDiv = `
                <div class="content" id="profile-pic">
                    ~
                    <img src="`+image+`">
                    ~
                </div>
                
                <div class="talk-desc">
                    <h4>`+(linkInc ? `<a target="_blank" href="`+link+`"> > `+name+`</a>` : name)+`</h4>
                    <h5>`+topic+`</h5>
            `;

            let description = ``;
            for (let i=0; i<descriptionPars.length; i++) {
                description += `<p>`+descriptionPars[i]+`</p>`;
            }

            let footnotes = `<ul class="footnotes">`;
            for (let i=0; i<footnotesList.length; i++) {
                footnotes += `<li>`+footnotesList[i]+`</li>`;
            }
            footnotes += `</ul>`;
            
            let smallInGrid = document.createElement('div');
            smallInGrid.className = "base-info";
            smallInGrid.innerHTML = startOfDiv+descriptionPars[0].slice(0, 55)+"..."+`</p>
                    
                    <button onclick="openModal('`+type+i+`')">See More</button>
                </div>
            `;

            let modal = document.createElement('div');
            modal.id = type+i;
            modal.className = "modal";
            modal.innerHTML = `
                <div class="info-expanded">`+startOfDiv+description+footnotes+`
                    </div>

                    <span class="close" onclick="closeModal('`+type+i+`')">&times;</span>
                </div>
            `;

            if ((i+1) % 2 == 1 && i+1 == numCells) { //if this is the last cell & it's in its own row
                smallInGrid.id = "last-cell";
            }
            smallInGrid.appendChild(modal);
            currentRow.appendChild(smallInGrid);

            if ((i+1) % 2 == 0) { //move to the next row for the next cell
                currentRow = section.getElementsByClassName("row")[(i+1)/2];
            }
        }
    }
}

function fillOutImages(imageData, cols) {
    numCols = cols.length;

    let images = (Object.keys(imageData).includes("images") ? imageData.images : []);
    // console.log(images.length);

    if (images.length < numCols) { //hide the extra cols
        let diff;
        for (let i=images.length; i<numCols; i++) {
            cols[i].style.display = "none";
            diff ++;
        }

        numCols -= diff; //so the hidden cols aren't factored into later calculations
        if (numCols == 0) {
            return; //don't bother filling out cols which don't exist
        }
    }

    let numByCol = Math.ceil(images.length/numCols);
    let currentColNum = 0;
    for (let i=0; i<images.length; i++) {
        let item = document.createElement("li");

        let image = document.createElement("img");
        image.src = images[i];
        item.append(image);
        cols[currentColNum].append(item);

        if (i+1 == numByCol) {
            currentColNum++; 
        }
    }
}

function fillOutGoals(goalData) {
    let goals = Object.keys(goalData).includes("goals") ? goalData.goals : [];
    let list = document.getElementById("where-next").getElementsByTagName("ol")[1];
    let modals = document.getElementById("where-next").getElementsByClassName("modals")[0];

    if (goals.length == 0) {
        list.innerText = "Error: couldn't load goals";
    }

    for (let i=0; i < goals.length; i++) {
        let goal = Object.keys(goals[i]).includes("goal") && goals[i].goal.length > 0 ? goals[i].goal : "Couldn't load goal";
        let deadline = Object.keys(goals[i]).includes("deadline") && goals[i].deadline.length > 0 ? goals[i].deadline : "Couldn't load deadline";
        let why = Object.keys(goals[i]).includes("why")? goals[i].why : "";
        let how = Object.keys(goals[i]).includes("how") ? goals[i].how : "";

        if (why.length == 0 && how.length == 0) {
            why = "Couldn't load description";
            how = why;
        }

        //add it to the list
        let item = document.createElement("li");
        item.setAttribute("onclick", "openModal('goal"+(i+1)+"')");
        item.append(goal);
        list.append(item);

        //make a modal for it
        let modalInner = `
            <div class="info-expanded">
                <div>
                    <h4>`+goal+`</h4>
                    <h5> Deadline: `+deadline+`</h5>
                    <p><b>Why:</b> `+why+`</p>
                    <p><b>How:</b> `+how+`</p>
                </div>
                <span class="close" onclick="closeModal('goal`+(i+1)+`')">&times</span>
            </div>
        `;

        let modal = document.createElement("div");
        modal.className = "modal";
        modal.id = "goal"+(i+1);
        modal.innerHTML = modalInner;
        modals.append(modal);
    }
}

function fillOutResources(resourceData) {
    let resources = Object.keys(resourceData).includes("resources") ? resourceData.resources : [];
    let list = document.getElementById("where-next").getElementsByTagName("ol")[0];
    let modals = document.getElementById("where-next").getElementsByClassName("modals")[0];

    if (resources.length == 0) {
        list.innerText = "Error: couldn't load resources";
    }

    for (let i=0; i < resources.length; i++) {
        let title = Object.keys(resources[i]).includes("title") && resources[i].title.length > 0 ? resources[i].title : "Couldn't load title";
        let author = Object.keys(resources[i]).includes("author") && resources[i].author.length > 0 ? resources[i].author : "Couldn't load author";
        let format = Object.keys(resources[i]).includes("format") && resources[i].format.length > 0 ? resources[i].format : "Couldn't load format";
        let read = Object.keys(resources[i]).includes("read") && resources[i].format.length > 0 ? resources[i].read : "Unread";
        let explanation = Object.keys(resources[i]).includes("explanation") && resources[i].explanation.length > 0 ? resources[i].explanation : "Couldn't load explanation";
        let image = Object.keys(resources[i]).includes("image") && resources[i].image.length > 0 ? resources[i].image : "../assets/images/placeholder.png";

        //add it to the list
        let item = document.createElement("li");
        item.setAttribute("onclick", "openModal('resource"+(i+1)+"')");
        item.append(title+` by `+author);
        list.append(item);

        //make a modal for it
        let modalInner = `
            <div class="info-expanded">
                <div class="content" id="profile-pic">
                    ~
                    <img src="`+image+`">
                    ~
                </div>
                <div class="talk-desc">
                    <h4 style="display: inline">`+title+`</h4>
                    <h6 style="display: inline">by `+author+`</h6>
                    <h5>`+read+`, `+format+`</h5>
                    <p>`+explanation+`</p>
                </div>
                <span class="close" onclick="closeModal('resource`+(i+1)+`')">&times</span>
            </div>
        `;

        let modal = document.createElement("div");
        modal.className = "modal";
        modal.id = "resource"+(i+1);
        modal.innerHTML = modalInner;
        modals.append(modal);
    }
}
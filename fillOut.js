loadData();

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

    fillOutGrid(talksData, talksSection);
    fillOutGrid(beyondData, beyondSection);
    fillOutGrid(developedData, developedSection)
}

function fillOutGrid(data, section) {
    //important bits
    const contentList = Object.keys(data).includes("content") ? data.content : ["No content found"];
    const numCells = contentList.length;
    console.log(numCells);

    const numRows = Math.ceil(numCells/2);

    if (numCells == 1 && contentList[0] === "No talks found") { //if there isn't any content
        console.log("error: no talks found");
        section.innerHTML = "<p><b>Error</b>: " + contentList[0] + "</p>";
    } else {
        for (let i = 0; i<numRows; i++) { //make rows
            section.innerHTML = section.innerHTML + "<div class=\"row\"></div>";
        }

        let currentRow = section.getElementsByClassName("row")[0];
        
        for (let i = 0; i<numCells; i++) { //put each cell in (2 per row)
            let talk = contentList[i];

            let name = Object.keys(contentList[i]).includes("name") ? (contentList[i].name.length > 0 ? contentList[i].name : "No name given") : "Couldn't load name";
            let topic = Object.keys(contentList[i]).includes("topic") ? (contentList[i].topic.length > 0 ? contentList[i].topic : "No topic given") : "Couldn't load topic";
            let description = Object.keys(contentList[i]).includes("description") ? (contentList[i].description.length > 0 ? contentList[i].description : "No description given") : "Couldn't load description";
            let image = Object.keys(contentList[i]).includes("image") ? contentList[i].image : "../images/";
            let linkInc = Object.keys(contentList[i]).includes("link");
            let link;

            if (linkInc) {
                link = contentList[i].link;
            }

            let startOfDiv = `
                <div class="content" id="profile-pic">
                    <img src="`+image+`">
                </div>
                
                <div>
                    <h4>`+(linkInc ? `<a href="`+link+`">`+name+`</a>` : name)+`</h4>
                    <h5>`+topic+`</h5>
                    <p>
            `;
            
            let smallInGrid = document.createElement('div');
            smallInGrid.className = "talk-info";
            smallInGrid.innerHTML = startOfDiv+description.slice(0, 25)+"..."+`</p>
                    
                    <button onclick="openModal('`+"talk"+i+`')">See More</button>
                </div>
            `;

            let modal = document.createElement('div');
            modal.id = "talk"+i;
            modal.className = "modal";
            modal.innerHTML = `
                <div class="talk-info-expanded">`+startOfDiv+description+`</p>
                    </div>

                    <span class="close" onclick="closeModal('`+"talk"+i+`')">&times;</span>
                </div>
            `;

            if ((i+1) % 2 == 1 && i+1 == numCells) { //if this is the last cell & it's in its own row
                smallInGrid.style.position = "relative";
                smallInGrid.style.left = "25%";
            }
            smallInGrid.appendChild(modal);
            currentRow.appendChild(smallInGrid);

            if ((i+1) % 2 == 0) { //move to the next row for the next cell
                currentRow = section.getElementsByClassName("row")[(i+1)/2];
            }
        }
    }
}

function fillOutBeyond(beyondData) {}
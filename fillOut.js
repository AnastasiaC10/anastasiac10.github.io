loadData();

async function loadData() {
    let talksData = {};
    let beyonData = {};

    try {
        const response = await fetch("../jsons/talks.json");
        talksData = await response.json();
    } catch(error) {
        talksData = {};
    }

    try {
        const response = await fetch("../jsons/beyond.json");
        beyondData = await response.json();
    } catch(error) {
        beyondData = {};
    }

    fillOutTalks(talksData);
    fillOutBeyond(beyondData);
}

function fillOutTalks(talksData) {
    //important bits
    const talksSection = document.getElementById("from-others").getElementsByClassName("grid")[0];
    const talksList = Object.keys(talksData).includes("talks") ? talksData.talks : ["No talks found"];
    const numTalks = talksList.length;

    const numRows = Math.ceil(numTalks/2);

    if (numTalks == 1 && talksList[0] === "No talks found") { //if there aren't any talks
        console.log("error: no talks found");
        talksSection.innerHTML = "<p><b>Error</b>: " + talksList[0] + "</p>";
    } else {
        for (let i = 0; i<numRows; i++) { //make rows
            talksSection.innerHTML = talksSection.innerHTML + "<div class=\"row\"></div>";
        }

        let currentRow = talksSection.getElementsByClassName("row")[0];
        
        for (let i = 0; i<numTalks; i++) { //put each talk in
            let talk = talksList[i];

            let name = Object.keys(talksList[i]).includes("name") ? (talksList[i].name.length > 0 ? talksList[i].name : "No name given") : "Couldn't load name";
            let topic = Object.keys(talksList[i]).includes("topic") ? (talksList[i].topic.length > 0 ? talksList[i].topic : "No topic given") : "Couldn't load topic";
            let description = Object.keys(talksList[i]).includes("description") ? (talksList[i].description.length > 0 ? talksList[i].description : "No description given") : "Couldn't load description";
            let image = Object.keys(talksList[i]).includes("image") ? talksList[i].image : "../images/";

            let startOfDiv = `
                <div class="content" id="profile-pic">
                    <img src="`+image+`">
                </div>
                
                <div>
                    <h4>`+name+`</h4>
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

            smallInGrid.appendChild(modal);
            currentRow.appendChild(smallInGrid);

            if ((i+1) % 2 == 0) { //move to the next row for the next talk
                currentRow = talksSection.getElementsByClassName("row")[(i+1)/2];
            }
        }
    }
}

function fillOutBeyond(beyondData) {}
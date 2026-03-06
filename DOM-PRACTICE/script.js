$(document).ready(function () {
    let features = [];
    $("#addFeatureBtn").on("click", function () {
        const featureName = $("#featureName").val().trim();

        if (featureName === "") {
            alert("Feature name cannot be empty");
            return;
        }

        features.push({
            name: featureName,
            enabled: false
        });

        $("#featureName").val("");
        renderFeatures();
    });
    $("#featureList").on("click", ".toggle-btn", function () {
        const index = $(this).data("index");

        features[index].enabled = !features[index].enabled;
        renderFeatures();
    });
    function renderFeatures() {
        $("#featureList").empty();

        $.each(features, function (index, feature) {

            const statusClass = feature.enabled ? "on" : "off";
            const statusText = feature.enabled ? "ON" : "OFF";

            const listItem = `
                <li>
                    <span>${feature.name}</span>
                    <span class="status ${statusClass}">${statusText}</span>
                    <button class="toggle-btn" data-index="${index}">
                        Toggle
                    </button>
                </li>
            `;

            $("#featureList").append(listItem);
        });
    }

});

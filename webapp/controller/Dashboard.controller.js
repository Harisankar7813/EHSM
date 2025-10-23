sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function(Controller) {
    "use strict";

    return Controller.extend("EHSM.controller.Dashboard", {
        onInit: function() {
            // init logic if needed
        },

        // Navigate to Risk Assessment Page
        onRiskTilePress: function() {
            this.getOwnerComponent().getRouter().navTo("RiskAssesment");
        },

        // Navigate to Incident Management Page
        onIncidentTilePress: function() {
            this.getOwnerComponent().getRouter().navTo("IncidentManagement");
        }
    });
});

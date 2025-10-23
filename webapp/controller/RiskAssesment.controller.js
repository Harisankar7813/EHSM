sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("EHSM.controller.RiskAssesment", {
        onInit: function () {
            // Create and set OData Model
            var sServiceUrl = "/sap/opu/odata/sap/ZHS_RISKASSESMENT_EHSM_CDS/"; // ✅ fixed service URL
            var oModel = new sap.ui.model.odata.v2.ODataModel(sServiceUrl, {
                useBatch: false
            });

            this.getView().setModel(oModel);
        },

        onRefresh: function () {
            var oTable = this.byId("riskTable");
            var oBinding = oTable.getBinding("items");
            if (oBinding) {
                oBinding.refresh(true);
                MessageToast.show("Data refreshed");
            }
        }
    });
});

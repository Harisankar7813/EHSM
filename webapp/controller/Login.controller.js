sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function(Controller, MessageToast) {
    "use strict";

    return Controller.extend("EHSM.controller.Login", {
        onLogin: function () {
            var empId = this.byId("empId").getValue();
            var password = this.byId("password").getValue();
            var that = this;

            if (!empId || !password) {
                MessageToast.show("Please enter EMPID and Password");
                return;
            }

            var sServiceUrl = "/sap/opu/odata/sap/ZHS_LOGIN_EHSM_CDS/";

            var oModel = new sap.ui.model.odata.v2.ODataModel(sServiceUrl, {
                useBatch: false
            });

            var sPath = "/ZHS_LOGIN_EHSM?$filter=pernr eq '" + empId + "' and password eq '" + password + "'";

            oModel.read(sPath, {
                success: function(oData) {
                    if (oData.results && oData.results.length > 0) {
                        MessageToast.show("Login Successful");

                        // 👇 Navigate to Dashboard
                        that.getOwnerComponent().getRouter().navTo("Dashboard");
                        
                    } else {
                        MessageToast.show("Invalid EMPID or Password");
                        that.byId("msgText").setText("Invalid Login!");
                    }
                },
                error: function(oError) {
                    MessageToast.show("Service Error: " + oError.message);
                }
            });
        }
    });
});

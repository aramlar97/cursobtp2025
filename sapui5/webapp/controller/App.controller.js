sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    
],
    /**
     * typeof {sap.ui.core.mvc.Controller} Controller
     * typeof {sap.m.MessageToast} MessageToast
     * typeof {sap/ui/model/resource/ResourceModel} ResourceModel
     */
    function (Controller, MessageToast, Models, ResourceModel) {
        "use strict";
        return Controller.extend("logaligroup.sapui5.controller.App", {
            onInit: function () {
               
      
        },
            onShowHello: function () {
                //              Obtener el texto del modelo i18n 

                var oBundle = this.getView().getModel("i18n").getResourceBundle(); 

//              Obtener la propiedad recipient  

                var sRecipient = this.getView().getModel().getProperty("/recipient/name"); 

                var sMsg = oBundle.getText("holaMsg", [sRecipient]); 

                MessageToast.show(sMsg, {

                    duration: 3000,

                    width: "15em",

                    my: "CenterCenter",

                    at: "CenterCenter",

                    of: window,

                    offset: "4 4",

                    collision: "fit fit",

                    onClose: null,

                    autoClose: true,

                    animationTimingFunction: "ease",

                    animationDuration: 1000,

                    closeOnBrowserNavigation: true

                });

            } 

    }); 

}); 
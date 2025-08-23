sap.ui.define([
    "sap/ui/core/UIComponent",
    "logaligroup/sapui5/model/Models",
     "sap/ui/model/resource/ResourceModel",
    "./controller/HolaDialog"
],
/**
 * typeof {sap.ui.core.UIComponent} UIComponent
 */

function (UIComponent, Models, ResourceModel,HolaDialog) {
    return UIComponent.extend("logaligroup.sapui5.Component", {
        
        metadata:{
            manifest: "json"
            //"rootview":{
            //    "viewName": "logaligroup.sapui5.view.App",
            //   "type": "xml",
            //    "async": true,
            //   "id":"app"
            //}
        },

        init: function () {
            UIComponent.prototype.init.apply(this,arguments);
            
            // Establecemos la vista a travez del controlador (this) 
            this.setModel(Models.createRecipient());
            // Establecemos el modelo 118n en la vista 
            var i18nModel = new ResourceModel({ bundleName: "logaligroup.sapui5.i18n.i18n" });
            this.setModel(i18nModel, "i18n");
             this._holaDialog = new HolaDialog(this.getRootControl());
        },
         exit:function(){
            this._holaDialog.destroy();
            delete this._holaDialog;
        },
        openHolaDialog:function(){
            this._holaDialog.open();
        }
    });
});



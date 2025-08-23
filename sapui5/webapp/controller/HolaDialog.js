sap.ui.define([
    'sap/ui/base/ManagedObject',
    'sap/ui/core/Fragment'
], 
/**
 * 
 * @param {typeof sap.ui.base.ManagedObject} ManagedObject 
 * @param {typeof sap.ui.core.Fragment} Fragment
 */
function(ManagedObject, Fragment) {
    'use strict';

    return ManagedObject.extend("logaligroup.sapui5.controller.HolaDialog",{
        constructor: function (oView) {
            this._oView = oView;
        },
        exit: function () {
            delete this._oView;
        },
        open:function () {
            const oView = this._oView;

            //create dialog lazily
            if (!oView.byId("holaDialog")){
              let oFragmentController = {
                onCloseDialog:function () {
                oView.byId("holaDialog").close();
                }
              };
              //load asyncronous XML fragment
              Fragment.load({
                id: oView.getId(),
                name: "logaligroup.sapui5.view.HolaDialog",
                controller: oFragmentController
              }).then(function (oDialog){
                oView.addDependent(oDialog);
                oDialog.open();
              });
            }else{
            oView.byId("holaDialog").open();
          }
        }
    });
});

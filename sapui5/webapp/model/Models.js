sap.ui.define([ 

    "sap/ui/model/json/JSONModel" 

], 

    /** 

     *    * @param {typeof sap.ui.model.json.JSONModel} JSONModel 

     */ 

    function (JSONModel) { 

        "use strict"; 

        return { 

            createRecipient: function () { 

                var oData = { 

                    recipient: { 

                        name: "Mundo" 

                    } 

                }; 

//            Devolvemos el modelo que en este caso es un JSONModel  

                return new JSONModel(oData); 

            } 

        } 

    } 

) 
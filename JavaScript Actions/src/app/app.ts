
import {
  PdfViewer,
  Toolbar,
  Magnification,
  Navigation,
  Annotation,
  LinkAnnotation,
  ThumbnailView,
  BookmarkView,
  TextSelection,
  TextSearch,
  FormFields,
  FormDesigner,
  PageOrganizer
} from '@syncfusion/ej2-pdfviewer';
// Inject required modules
PdfViewer.Inject(
  Toolbar,
  Magnification,
  Navigation,
  Annotation,
  LinkAnnotation,
  ThumbnailView,
  BookmarkView,
  TextSelection,
  TextSearch,
  FormFields,
  FormDesigner,
  PageOrganizer
);
// Create the viewer
const viewer: PdfViewer = new PdfViewer({
  documentPath: 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf',
  resourceUrl: 'https://cdn.syncfusion.com/ej2/31.2.2/dist/ej2-pdfviewer-lib',
});
viewer.appendTo('#PdfViewer');

document.getElementById('addFormatTextboxFields')?.addEventListener('click', function () {
  var numberField: any = {
    name: "NumberField",
    bounds: { X: 146, Y: 200, Width: 200, Height: 24 },
    pageNumber: 1,
    fontSize: 10,
    color: "black",
    fontFamily: "Helvetica",
    backgroundColor: "#daeaf7ff",
    borderColor: "#303030",
    alignment: "Left",
    isReadOnly: false,
    visibility: "visible",
    isRequired: false,
    isPrint: true,
    tooltip: "",
    thickness: 1,
    actions: {
      format: {
        script: 'AFNumber_Format(2, 0, 0, 0, "$", true)'
      }
    }
  };
  viewer.formDesignerModule.addFormField("Textbox", numberField);
  var percentField: any = {
    name: "PercentField",
    bounds: { X: 146, Y: 300, Width: 200, Height: 24 },
    pageNumber: 1,
    fontSize: 10,
    color: "black",
    fontFamily: "Helvetica",
    backgroundColor: "#daeaf7ff",
    borderColor: "#303030",
    alignment: "Left",
    isReadOnly: false,
    visibility: "visible",
    isRequired: false,
    isPrint: true,
    tooltip: "",
    thickness: 1,
    actions: {
      format: {
        script: 'AFPercent_Format(2, 0)'
      }
    }
  };
  viewer.formDesignerModule.addFormField("Textbox", percentField);
  var specialField: any = {
    name: "SpecialField",
    bounds: { X: 146, Y: 400, Width: 200, Height: 24 },
    pageNumber: 1,
    fontSize: 10,
    color: "black",
    fontFamily: "Helvetica",
    backgroundColor: "#daeaf7ff",
    borderColor: "#303030",
    alignment: "Left",
    isReadOnly: false,
    visibility: "visible",
    isRequired: false,
    isPrint: true,
    tooltip: "",
    thickness: 1,
    actions: {
      format: {
        script: 'AFSpecial_Format(0)'
      }
    }
  };
  viewer.formDesignerModule.addFormField("Textbox", specialField);
  var maskField: any = {
    name: "MaskField",
    bounds: { X: 146, Y: 500, Width: 200, Height: 24 },
    pageNumber: 1,
    fontSize: 10,
    color: "black",
    fontFamily: "Helvetica",
    backgroundColor: "#daeaf7ff",
    borderColor: "#303030",
    alignment: "Left",
    isReadOnly: false,
    visibility: "visible",
    isRequired: false,
    isPrint: true,
    tooltip: "",
    thickness: 1,
    actions: {
      keyPressed: {
        script: 'AFSpecial_KeystrokeEx("AAA-9999")'
      }
    }
  };
  viewer.formDesignerModule.addFormField("Textbox", maskField);
});

document.getElementById('addFormatDropdownFields')?.addEventListener('click', function () {
  // Number Format Dropdown
  const numberFormatDropDown: any = {
    name: 'NumberFormatDropDown',
    bounds: { X: 446, Y: 200, Width: 200, Height: 24 },
    pageNumber: 1,
    fontSize: 10,
    color: 'black',
    fontFamily: 'Helvetica',
    backgroundColor: '#daeaf7ff',
    borderColor: '#303030',
    alignment: 'Left',
    isReadOnly: false,
    visibility: 'visible',
    isRequired: false,
    isPrint: true,
    tooltip: 'Number Format',
    thickness: 1,
    options: [
      { itemName: '1', itemValue: '1' },
      { itemName: '11', itemValue: '11' }
    ],
    actions: {
      format: {
        script: 'AFNumber_Format(2, 0, 0, 0, "", true)'
      },
      keyPressed: {
        script: 'AFNumber_Keystroke(2, 0, 0, 0, "", true)'
      }
    }
  };
  viewer.formDesignerModule.addFormField('DropDown', numberFormatDropDown);
  // Percentage Format Dropdown
  const percentageFormatDropDown: any = {
    name: 'PercentageFormatDropDown',
    bounds: { X: 446, Y: 300, Width: 200, Height: 24 },
    pageNumber: 1,
    fontSize: 10,
    color: 'black',
    fontFamily: 'Helvetica',
    backgroundColor: '#daeaf7ff',
    borderColor: '#303030',
    alignment: 'Left',
    isReadOnly: false,
    visibility: 'visible',
    isRequired: false,
    isPrint: true,
    tooltip: 'Percentage Format',
    thickness: 1,
    options: [
      { itemName: '1', itemValue: '1' },
      { itemName: '11', itemValue: '11' }
    ],
    actions: {
      format: {
        script: 'AFPercent_Format(2, 0)'
      },
      keyPressed: {
        script: 'AFPercent_Keystroke(2, 0)'
      }
    }
  };
  viewer.formDesignerModule.addFormField('DropDown', percentageFormatDropDown);
  // Special Format Dropdown
  const specialFormatDropDown: any = {
    name: 'SpecialFormatDropDown',
    bounds: { X: 446, Y: 400, Width: 200, Height: 24 },
    pageNumber: 1,
    fontSize: 10,
    color: 'black',
    fontFamily: 'Helvetica',
    backgroundColor: '#daeaf7ff',
    borderColor: '#303030',
    alignment: 'Left',
    isReadOnly: false,
    visibility: 'visible',
    isRequired: false,
    isPrint: true,
    tooltip: 'Special Format',
    thickness: 1,
    options: [
      { itemName: '12345', itemValue: '12345' },
      { itemName: '67890', itemValue: '67890' }
    ],
    actions: {
      format: {
        script: 'AFSpecial_Format(0)'
      }
    }
  };
  viewer.formDesignerModule.addFormField('DropDown', specialFormatDropDown);
  // Custom Mask Format Dropdown
  const customMaskDropDown: any = {
    name: 'CustomMaskDropDown',
    bounds: { X: 446, Y: 500, Width: 200, Height: 24 },
    pageNumber: 1,
    fontSize: 10,
    color: 'black',
    fontFamily: 'Helvetica',
    backgroundColor: '#daeaf7ff',
    borderColor: '#303030',
    alignment: 'Left',
    isReadOnly: false,
    visibility: 'visible',
    isRequired: false,
    isPrint: true,
    tooltip: 'Custom Mask Format (AAA-9999)',
    thickness: 1,
    options: [
      { itemName: 'ABC-1234', itemValue: 'ABC-1234' },
      { itemName: 'XYZ-5678', itemValue: 'XYZ-5678' }
    ],
    actions: {
      keyPressed: {
        script: 'AFSpecial_KeystrokeEx("AAA-9999")'
      }
    }
  };
  viewer.formDesignerModule.addFormField('DropDown', customMaskDropDown);
});

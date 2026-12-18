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


// Create the PDF Viewer
const pdfviewer: PdfViewer = new PdfViewer({
  documentPath: 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf',
  resourceUrl: 'https://cdn.syncfusion.com/ej2/31.2.2/dist/ej2-pdfviewer-lib',
  isAnnotationToolbarOpen: true,
  isCommandPanelOpen: true
});

pdfviewer.appendTo('#PdfViewer');


// Enable Polyline annotation drawing mode
document
  .getElementById('TogglePolyLine')
  ?.addEventListener('click', () => {

    pdfviewer.annotation.setAnnotationMode('Polyline');

  });


// Add Polyline annotation programmatically
document
  .getElementById('AddPolyLine')
  ?.addEventListener('click', () => {

    pdfviewer.annotation.addAnnotation('Polyline', {
      pageNumber: 1,
      vertexPoints: [
        { x: 100, y: 100 },
        { x: 200, y: 150 },
        { x: 300, y: 100 }
      ],
      strokeColor: '#FF0000',
      thickness: 2,
      opacity: 1,
      author: 'Guest',
      subject: 'Polyline Annotation'
    } as any);

  });


// Edit the added Polyline annotation
document
  .getElementById('EditPolyLine')
  ?.addEventListener('click', () => {

    const collection = (pdfviewer as any).annotationCollection;

    if (!collection || collection.length === 0) {
      return;
    }

    const polyline = collection.find(
      (annotation: any) =>
        annotation.subject === 'Polyline Annotation'
    );

    if (polyline) {

      polyline.strokeColor = '#0000FF';
      polyline.thickness = 5;
      polyline.opacity = 0.5;
      polyline.subject = 'Edited Polyline';

      polyline.vertexPoints = [
        { x: 100, y: 100 },
        { x: 250, y: 200 },
        { x: 400, y: 120 }
      ];

      pdfviewer.annotation.editAnnotation(polyline);
    }

  });


// Delete the most recently added annotation
document
  .getElementById('DeleteAnnotation')
  ?.addEventListener('click', () => {

    const collection = (pdfviewer as any).annotationCollection;

    if (collection && collection.length > 0) {

      const annotation = collection[collection.length - 1];

      pdfviewer.annotation.deleteAnnotationById(
        annotation.annotationId
      );
    }

  });
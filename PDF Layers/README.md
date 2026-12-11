# TypeScript PDF Viewer: Layer Support Demo

This sample demonstrates **PDF layer (Optional Content Group, or OCG) support** in the Syncfusion TypeScript PDF Viewer through both the built-in user interface and programmatic APIs.

The sample uses `@syncfusion/ej2-pdfviewer` with TypeScript.

A layered architectural drawing is an ideal demonstration document: viewers can independently show or hide HVAC, structural grids, electrical layouts, plumbing, furniture, dimensions, and design notes without switching PDFs.

## Features

### 1. Manage layers using the PDF Viewer UI

1. Open the layered PDF.
2. Select the **Layers** icon in the PDF Viewer's left navigation pane.
3. Select or clear a layer checkbox to show or hide its content.
4. Right-click a layer and select **Properties** to edit supported layer settings, including its name, visibility, lock state, and print behavior.
5. Use the built-in layer panel to explore nested layer groups.

The demo enables layer support using `enableLayerView: true` and injects the `LayerView` module.

### 2. Manage layers programmatically

The sample's **Layer Management** sidebar demonstrates layer functionality through the `layerViewModule` API.

| Demo control | API / behavior |
| --- | --- |
| Refresh Layers | Reads `viewer.layerViewModule.layerCollection` |
| Layer visibility checkbox | Updates `layer.isVisible` and calls `edit(layer)` |
| Add Layer | `addLayer(parent, name, true)` |
| Add Group | `addGroup(parent, name)` |
| Apply Properties | Updates `name`, `isVisible`, `isLocked`, and `printState`, then calls `edit(layer)` |
| Move to Top | `move(layer, 0)` |
| Remove Layer | `remove(layer, false)` |
| Remove + Content | `remove(layer, true)` |
| Clear All | `clear()` |
| Add FreeText to Selected Layer | `annotation.addAnnotation('FreeText', { ..., layer })` |
| Download PDF | `viewer.download()` |
| Layer Events | Handles six layer events |

**Note:** The custom sidebar displays the top-level `layerCollection`. Use the built-in Layers panel for nested layer navigation. Adding a layer or group in the custom sidebar requires selecting an existing parent node.

### 3. Assign annotations to layers

Select a layer in the custom sidebar and choose **Add FreeText to Selected Layer**.

The sample creates a FreeText annotation on the first page and associates it with the selected layer. Hiding the layer also hides its associated annotation.

### 4. Configure print behavior

Select a layer and choose one of the following settings:

- **Always Print:** Print the layer even when hidden.
- **Never Print:** Exclude the layer from printing.
- **Print When Visible:** Print only when the layer is visible.

Click **Apply Properties** to save the selected setting to the viewer's layer model.

### 5. Monitor layer events

The **Layer Events** section displays recent changes, such as additions, removals, moves, visibility changes, and property updates.

The sample demonstrates canceling a visibility change for a locked layer using `layerVisibilityChanging`.

## Getting started

### Prerequisites

- A TypeScript application with a bundler.
- `@syncfusion/ej2-pdfviewer` installed at a version supporting the layer APIs.
- A PDF containing optional content groups.

### Install the package

```bash
npm install @syncfusion/ej2-pdfviewer
```

### Add the styles

Include the Syncfusion theme stylesheet:

```html
<link href="https://cdn.syncfusion.com/ej2/35.2.17/material.css" rel="stylesheet">
```

### Add a sample PDF

Place `layered-document.pdf` in the application's `public` directory so it is served from `/layered-document.pdf`.

### Initialize the PDF Viewer

The viewer is configured in standalone mode:

```typescript
const viewer: PdfViewer = new PdfViewer({
    documentPath: window.location.origin + '/layered-document.pdf',
    resourceUrl:
        'https://cdn.syncfusion.com/ej2/35.2.17/dist/ej2-pdfviewer-lib',
    enableLayerView: true
});

viewer.appendTo('#PdfViewer');
```

The complete sample additionally injects the required services and handles six layer events.

### Run the application

```bash
npm start
```

Open the application in your browser and load the layered PDF.

## Suggested demonstration walkthrough

1. **Show the original drawing:** Open an OCG-enabled architectural PDF with all layers visible.
2. **Demonstrate the built-in UI:** Open the PDF Viewer's Layers panel and hide HVAC or Electrical.
3. **Demonstrate programmatic control:** Select a layer in the custom sidebar and toggle its visibility.
4. **Edit properties:** Rename a layer, change its lock state, and apply a print setting.
5. **Manage the hierarchy:** Add a child layer or group under a selected parent, then move or remove a selected layer.
6. **Demonstrate annotation integration:** Add a FreeText annotation to a selected layer, then hide that layer.
7. **Inspect events:** Review the Layer Events log.
8. **Export:** Download the modified PDF.

## Important considerations

- Layer support described here is for the PDF Viewer's **standalone mode**.
- PDFs without OCGs have an empty layer collection.
- The custom sidebar demonstrates top-level nodes; nested items are shown in the built-in panel.
- Removing a layer with `removeGraphicalContent = true` also removes its graphical content.
- Layer changes are not included in the annotation undo/redo history.
- Layer settings and operations are subject to restrictions in the loaded document.
- This TypeScript port has not yet been compiled or runtime-tested. Package exports, `LayerPrintState` values, and layer event typings should be verified against the installed package version.

## Reference

- [Syncfusion JavaScript PDF Viewer API Reference](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default)

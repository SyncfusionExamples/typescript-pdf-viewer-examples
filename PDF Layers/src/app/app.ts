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
  Print,
  LayerView,
  Layer,
  LayerGroup,
  LayerNode,
  LayerPrintState,
  FreeTextSettings
} from '@syncfusion/ej2-pdfviewer';


// Inject required modules
PdfViewer.Inject(
  LayerView,
  Toolbar,
  Magnification,
  Navigation,
  Annotation,
  LinkAnnotation,
  ThumbnailView,
  BookmarkView,
  TextSelection,
  TextSearch,
  Print
);


// --------------------------------------------------
// Variables
// --------------------------------------------------

let layers: LayerNode[] = [];
let selectedIndex: number = -1;
let selectedNode: LayerNode | undefined;
let selectedLayer: Layer | undefined;
let events: string[] = [];


// --------------------------------------------------
// PDF Viewer Initialization
// --------------------------------------------------

const viewer: PdfViewer = new PdfViewer({

  documentPath: window.location.origin + '/resources/layered-document.pdf',

  resourceUrl:
    'https://cdn.syncfusion.com/ej2/35.2.17/dist/ej2-pdfviewer-lib',

  enableLayerView: true,

  documentLoad: () => {
    refreshLayers();
  },

  layerAdded: (args: any) => {
    log('Added: ' + args.layer?.name);
    refreshLayers();
  },

  layerRemoved: (args: any) => {
    log('Removed: ' + args.layer?.name);
    refreshLayers();
  },

  layerMoved: (args: any) => {
    log(`Moved: ${args.layer?.name} to index ${args.targetIndex}`);
    refreshLayers();
  },

  layerVisibilityChanging: (args: any) => {
    if (args.layer?.isLocked) {
      args.cancel = true;
      log('Visibility blocked for locked layer: ' + args.layer.name);
    }
  },

  layerVisibilityChanged: (args: any) => {
    log(`Visibility: ${args.layer?.name} = ${args.isVisible}`);
    refreshLayers();
  },

  layerPropertyChanged: (args: any) => {
    log('Properties changed: ' + args.layer?.name);
    refreshLayers();
  }
});

viewer.appendTo('#PdfViewer');


// --------------------------------------------------
// Helpers
// --------------------------------------------------

function getLayerModule() {
  return viewer.layerViewModule;
}

function isLayer(node: LayerNode): node is Layer {
  return 'isVisible' in node;
}

function setStatus(message: string): void {
  document.getElementById('status')!.textContent = message;
}

function getValue(id: string): string {
  return (document.getElementById(id) as HTMLInputElement).value;
}

function setDisabled(id: string, disabled: boolean): void {
  (document.getElementById(id) as HTMLButtonElement).disabled = disabled;
}


// --------------------------------------------------
// Refresh Layers
// --------------------------------------------------

function refreshLayers(): void {

  const module = getLayerModule();

  layers = [...(module?.layerCollection || [])];

  if (selectedIndex >= layers.length) {
    selectedIndex = -1;
  }

  if (selectedIndex >= 0) {
    selectLayer(selectedIndex);
  } else {
    selectedNode = undefined;
    selectedLayer = undefined;
    updateProperties();
  }

  renderLayers();

  setStatus(`${layers.length} top-level layer nodes available.`);
}


// --------------------------------------------------
// Render Layer List
// --------------------------------------------------

function renderLayers(): void {

  const container = document.getElementById('layerList')!;

  container.innerHTML = '';

  if (!layers.length) {

    const empty = document.createElement('div');

    empty.className = 'hint';
    empty.style.padding = '12px';

    empty.textContent =
      'No layers found. Load a PDF containing optional content groups.';

    container.appendChild(empty);
  }

  layers.forEach((item: LayerNode, index: number) => {

    const row = document.createElement('div');

    row.className =
      'layer-row' + (selectedIndex === index ? ' active' : '');

    if (isLayer(item)) {

      const checkbox = document.createElement('input');

      checkbox.type = 'checkbox';
      checkbox.checked = item.isVisible;
      checkbox.disabled = item.isLocked;

      checkbox.setAttribute(
        'aria-label',
        'Toggle layer visibility'
      );

      checkbox.onclick = (event: MouseEvent) => {
        event.stopPropagation();
      };

      checkbox.onchange = (event: Event) => {
        toggleVisibility(
          item,
          (event.target as HTMLInputElement).checked
        );
      };

      row.appendChild(checkbox);

    } else {

      const folder = document.createElement('span');

      folder.textContent = '📁';

      row.appendChild(folder);
    }

    const name = document.createElement('span');

    name.className = 'layer-name';
    name.textContent = item.name;

    row.appendChild(name);

    const badge = document.createElement('span');

    badge.className = 'badge';
    badge.textContent = isLayer(item) ? 'Layer' : 'Group';

    row.appendChild(badge);

    row.onclick = () => {
      selectLayer(index);
      renderLayers();
    };

    container.appendChild(row);
  });

  setDisabled('clearLayers', !layers.length);
}


// --------------------------------------------------
// Select Layer
// --------------------------------------------------

function selectLayer(index: number): void {

  selectedIndex = index;
  selectedNode = layers[index];

  selectedLayer =
    selectedNode && isLayer(selectedNode)
      ? selectedNode
      : undefined;

  updateProperties();
}


// --------------------------------------------------
// Update Properties UI
// --------------------------------------------------

function updateProperties(): void {

  (document.getElementById('editName') as HTMLInputElement).value =
    selectedNode?.name || '';

  (document.getElementById('editVisible') as HTMLInputElement).checked =
    selectedLayer?.isVisible ?? true;

  (document.getElementById('editLocked') as HTMLInputElement).checked =
    selectedLayer?.isLocked ?? false;

  (document.getElementById('editPrintState') as HTMLSelectElement).value =
    selectedLayer?.printState ?? LayerPrintState.AlwaysPrint;

  setDisabled('editName', !selectedNode);
  setDisabled('editVisible', !selectedLayer);
  setDisabled('editLocked', !selectedLayer);
  setDisabled('editPrintState', !selectedLayer);

  setDisabled('applyProperties', !selectedLayer);
  setDisabled('moveToTop', !selectedLayer);
  setDisabled('removeLayer', !selectedNode);
  setDisabled('removeContent', !selectedNode);
  setDisabled('addFreeText', !selectedLayer);
}


// --------------------------------------------------
// Add Layer
// --------------------------------------------------

function addLayer(): void {

  const name = getValue('newName').trim();

  if (!selectedNode || !name) {
    setStatus('Select a parent and enter a valid name.');
    return;
  }

  getLayerModule()?.addLayer(
    selectedNode as Layer | LayerGroup,
    name,
    true
  );

  refreshLayers();
}


// --------------------------------------------------
// Add Group
// --------------------------------------------------

function addGroup(): void {

  const name = getValue('newName').trim();

  if (!selectedNode || !name) {
    setStatus('Select a parent and enter a valid name.');
    return;
  }

  getLayerModule()?.addGroup(
    selectedNode as Layer | LayerGroup,
    name
  );

  refreshLayers();
}


// --------------------------------------------------
// Toggle Visibility
// --------------------------------------------------

function toggleVisibility(node: LayerNode, checked: boolean): void {

  const layer = node as Layer;

  layer.isVisible = checked;

  getLayerModule()?.edit(layer);

  refreshLayers();
}


// --------------------------------------------------
// Apply Properties
// --------------------------------------------------

function applyProperties(): void {

  if (!selectedLayer) return;

  const name = getValue('editName').trim();

  if (!name) return;

  selectedLayer.name = name;

  selectedLayer.isVisible =
    (document.getElementById('editVisible') as HTMLInputElement).checked;

  selectedLayer.isLocked =
    (document.getElementById('editLocked') as HTMLInputElement).checked;

  selectedLayer.printState =
    getValue('editPrintState') as LayerPrintState;

  getLayerModule()?.edit(selectedLayer);

  refreshLayers();
}


// --------------------------------------------------
// Move Layer
// --------------------------------------------------

function moveToTop(): void {

  if (!selectedLayer) return;

  getLayerModule()?.move(selectedLayer, 0);

  refreshLayers();
}


// --------------------------------------------------
// Remove Layer
// --------------------------------------------------

function removeSelected(removeContent: boolean): void {

  if (!selectedNode) return;

  getLayerModule()?.remove(
    selectedNode as Layer,
    removeContent
  );

  selectedIndex = -1;
  selectedNode = undefined;
  selectedLayer = undefined;

  refreshLayers();
}


// --------------------------------------------------
// Clear Layers
// --------------------------------------------------

function clearLayers(): void {

  if (!window.confirm('Remove all layers from this document?')) {
    return;
  }

  getLayerModule()?.clear();

  selectedIndex = -1;
  selectedNode = undefined;
  selectedLayer = undefined;

  refreshLayers();
}


// --------------------------------------------------
// Add FreeText Annotation
// --------------------------------------------------

function addFreeText(): void {

  if (!selectedLayer) return;

  viewer.annotation.addAnnotation('FreeText', {

    offset: { x: 100, y: 100 },

    width: 230,
    height: 60,
    pageNumber: 0,

    defaultText: 'Layer-based FreeText annotation',

    layer: selectedLayer

  } as FreeTextSettings);

  log('FreeText added to ' + selectedLayer.name);
}


// --------------------------------------------------
// Download PDF
// --------------------------------------------------

function downloadPdf(): void {
  viewer.download();
}


// --------------------------------------------------
// Event Logging
// --------------------------------------------------

function log(message: string): void {

  events.unshift(
    `${new Date().toLocaleTimeString()} | ${message}`
  );

  events = events.slice(0, 30);

  renderEvents();
}

function renderEvents(): void {

  const container = document.getElementById('eventLog')!;

  container.innerHTML = '';

  if (!events.length) {
    container.textContent = 'Waiting for layer events...';
    return;
  }

  events.forEach((event: string) => {

    const item = document.createElement('div');

    item.className = 'event';
    item.textContent = event;

    container.appendChild(item);
  });
}


// --------------------------------------------------
// Button Event Handlers
// --------------------------------------------------

document.getElementById('refreshLayers')?.addEventListener(
  'click', refreshLayers
);

document.getElementById('addLayer')?.addEventListener(
  'click', addLayer
);

document.getElementById('addGroup')?.addEventListener(
  'click', addGroup
);

document.getElementById('applyProperties')?.addEventListener(
  'click', applyProperties
);

document.getElementById('moveToTop')?.addEventListener(
  'click', moveToTop
);

document.getElementById('removeLayer')?.addEventListener(
  'click', () => removeSelected(false)
);

document.getElementById('removeContent')?.addEventListener(
  'click', () => removeSelected(true)
);

document.getElementById('clearLayers')?.addEventListener(
  'click', clearLayers
);

document.getElementById('addFreeText')?.addEventListener(
  'click', addFreeText
);

document.getElementById('downloadPdf')?.addEventListener(
  'click', downloadPdf
);

document.getElementById('clearEvents')?.addEventListener(
  'click', () => {
    events = [];
    renderEvents();
  }
);
import { SimpleApiState, useSimpleApiState } from '@/simple-api-state/simple-api-state';

type FeatureToggle = {
  enabled: boolean;
};

const showNewFileViewer = new SimpleApiState<FeatureToggle>('/feature-toggle/show-new-file-viewer');
const stopDocumentsToDpo = new SimpleApiState<FeatureToggle>('/feature-toggle/stop-documents-to-dpo');
const showOldPdfViewer = new SimpleApiState<FeatureToggle>('/feature-toggle/show-old-pdf-viewer');

export const useShowNewFileViewerFeatureToggle = () => useSimpleApiState(showNewFileViewer);

export const useShowOldPdfViewerFeatureToggle = () => useSimpleApiState(showOldPdfViewer);

export const useStopDocumentsToDpoFeatureToggle = () => useSimpleApiState(stopDocumentsToDpo);

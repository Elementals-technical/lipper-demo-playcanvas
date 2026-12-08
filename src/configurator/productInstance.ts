import { ProductAttributesService } from '../services/productAttributes';
import { VIVID_API_CONFIG } from '../config/vividApiConfig';

export const DEFAULT_PRODUCT_ID = 2669;

export const lippertProductService = new ProductAttributesService({
  apiBaseUrl: VIVID_API_CONFIG.VITE_API_BASE_URL,
  productId: DEFAULT_PRODUCT_ID,
});

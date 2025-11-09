import ProductGallery from '../ProductGallery';
import mainImage from '@assets/generated_images/Main_product_white_background_df4ffdb9.png';
import detailImage from '@assets/generated_images/Detail_stitching_close-up_642297d8.png';
import buckleImage from '@assets/generated_images/Buckle_mechanism_angle_view_1fca515f.png';
import sideImage from '@assets/generated_images/Side_profile_thickness_view_fb1e208f.png';

export default function ProductGalleryExample() {
  const mockImages = [mainImage, detailImage, buckleImage, sideImage];
  return <ProductGallery images={mockImages} />;
}

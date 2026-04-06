/**
 * photos.js — Photo catalog
 *
 * HOW TO ADD MORE PHOTOS:
 * 1. Drop files into photos/<country>/
 * 2. Run: bash process-photos.sh   (converts HEIC + compresses)
 * 3. Add an entry below: { src, title, location }
 * 4. Commit and push to GitHub
 */

const PHOTOS = {

  italy: [
    { src: 'photos/italy/Venice.jpg',    title: '', location: 'Venice, Italy' },
    { src: 'photos/italy/DSC_2016.JPEG', title: '', location: 'Italy' },
    { src: 'photos/italy/DSC_2129.JPEG', title: '', location: 'Italy' },
    { src: 'photos/italy/DSC_2852.JPEG', title: '', location: 'Italy' },
    { src: 'photos/italy/DSC_2910.JPEG', title: '', location: 'Italy' },
    { src: 'photos/italy/DSC_2921.JPEG', title: '', location: 'Italy' },
    { src: 'photos/italy/DSC_2947.JPEG', title: '', location: 'Italy' },
    { src: 'photos/italy/DSC_2973.JPEG', title: '', location: 'Italy' },
    { src: 'photos/italy/DSC_8755.JPEG', title: '', location: 'Italy' },
    { src: 'photos/italy/DSC_9013.JPEG', title: '', location: 'Italy' },
    { src: 'photos/italy/DSC_9244.JPEG', title: '', location: 'Italy' },
    { src: 'photos/italy/DSC_9637.JPEG', title: '', location: 'Italy' },
  ],

  spain: [
    { src: 'photos/spain/DSC_0088.JPEG', title: '', location: 'Spain' },
    { src: 'photos/spain/DSC_0260.JPEG', title: '', location: 'Spain' },
    { src: 'photos/spain/DSC_0266.JPEG', title: '', location: 'Spain' },
    { src: 'photos/spain/DSC_0595.JPEG', title: '', location: 'Spain' },
    { src: 'photos/spain/DSC_0631.JPEG', title: '', location: 'Spain' },
    { src: 'photos/spain/DSC_0882.JPEG', title: '', location: 'Spain' },
    { src: 'photos/spain/DSC_1575.JPEG', title: '', location: 'Spain' },
    { src: 'photos/spain/DSC_1626.JPEG', title: '', location: 'Spain' },
    { src: 'photos/spain/DSC_2319.JPEG', title: '', location: 'Spain' },
    { src: 'photos/spain/DSC_2473.JPEG', title: '', location: 'Spain' },
    { src: 'photos/spain/DSC_6521.JPEG', title: '', location: 'Spain' },
    { src: 'photos/spain/DSC_9751.JPEG', title: '', location: 'Spain' },
  ],

  croatia: [
    { src: 'photos/croatia/DSC_2553.JPEG', title: '', location: 'Croatia' },
    { src: 'photos/croatia/DSC_2736.JPEG', title: '', location: 'Croatia' },
  ],

  portugal: [
    { src: 'photos/portugal/DSC_1092.JPEG', title: '', location: 'Portugal' },
    { src: 'photos/portugal/DSC_1112.JPEG', title: '', location: 'Portugal' },
    { src: 'photos/portugal/DSC_1119.JPEG', title: '', location: 'Portugal' },
    { src: 'photos/portugal/DSC_1198.JPEG', title: '', location: 'Portugal' },
    { src: 'photos/portugal/DSC_1229.JPEG', title: '', location: 'Portugal' },
    { src: 'photos/portugal/DSC_1355.JPEG', title: '', location: 'Portugal' },
    { src: 'photos/portugal/DSC_1357.JPEG', title: '', location: 'Portugal' },
  ],

  france: [
    { src: 'photos/france/IMG_1547.JPEG', title: '', location: 'France' },
    { src: 'photos/france/IMG_9673.JPEG', title: '', location: 'France' },
  ],

  greece: [
    { src: 'photos/greece/DSC_8573.JPEG', title: '', location: 'Greece' },
    { src: 'photos/greece/DSC_8709.JPEG', title: '', location: 'Greece' },
  ],

  hungary: [
    { src: 'photos/hungary/DSC_5445.JPEG', title: '', location: 'Hungary' },
  ],

  switzerland: [
    { src: 'photos/switzerland/DSC_7132.JPEG', title: '', location: 'Switzerland' },
    { src: 'photos/switzerland/IMG_5460.JPEG', title: '', location: 'Switzerland' },
  ],

  socal: [
    { src: 'photos/socal/DSC_4649.JPEG', title: '', location: 'SoCal' },
    { src: 'photos/socal/IMG_1891.JPEG', title: '', location: 'SoCal' },
    { src: 'photos/socal/IMG_2843.JPEG', title: '', location: 'SoCal' },
    { src: 'photos/socal/IMG_2987.JPEG', title: '', location: 'SoCal' },
  ],

};

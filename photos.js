/**
 * photos.js — Photo catalog
 *
 * HOW TO ADD MORE PHOTOS:
 * 1. Drop the file into the matching photos/<country>/ folder
 * 2. Add an entry below: { src, title, location }
 *
 * NOTE: .HEIC files (iPhone) are not supported by most browsers.
 *       Convert them to JPEG first (Preview on Mac: File > Export, choose JPEG).
 */

const PHOTOS = {

  italy: [
    { src: 'photos/italy/Venice.jpg',    title: '', location: 'Venice, Italy' },
    { src: 'photos/italy/DSC_2016.JPEG', title: '', location: 'Italy' },
    { src: 'photos/italy/DSC_2910.JPEG', title: '', location: 'Italy' },
    { src: 'photos/italy/DSC_2921.JPEG', title: '', location: 'Italy' },
    { src: 'photos/italy/DSC_2947.JPEG', title: '', location: 'Italy' },
    { src: 'photos/italy/DSC_8755.JPEG', title: '', location: 'Italy' },
    { src: 'photos/italy/DSC_9637.JPEG', title: '', location: 'Italy' },
  ],

  spain: [
    { src: 'photos/spain/DSC_0088.JPEG', title: '', location: 'Spain' },
    { src: 'photos/spain/DSC_0260.JPEG', title: '', location: 'Spain' },
    { src: 'photos/spain/DSC_0266.JPEG', title: '', location: 'Spain' },
    { src: 'photos/spain/DSC_0595.JPEG', title: '', location: 'Spain' },
    { src: 'photos/spain/DSC_0882.JPEG', title: '', location: 'Spain' },
    { src: 'photos/spain/DSC_1575.JPEG', title: '', location: 'Spain' },
    { src: 'photos/spain/DSC_1626.JPEG', title: '', location: 'Spain' },
    { src: 'photos/spain/DSC_2319.JPEG', title: '', location: 'Spain' },
    { src: 'photos/spain/DSC_6521.JPEG', title: '', location: 'Spain' },
  ],

  croatia: [
    { src: 'photos/croatia/DSC_2553.JPEG', title: '', location: 'Croatia' },
  ],

  portugal: [
    { src: 'photos/portugal/DSC_1092.JPEG', title: '', location: 'Portugal' },
    { src: 'photos/portugal/DSC_1112.JPEG', title: '', location: 'Portugal' },
    { src: 'photos/portugal/DSC_1198.JPEG', title: '', location: 'Portugal' },
    { src: 'photos/portugal/DSC_1355.JPEG', title: '', location: 'Portugal' },
    { src: 'photos/portugal/DSC_1357.JPEG', title: '', location: 'Portugal' },
  ],

  france: [
    { src: 'photos/france/IMG_1547.JPEG', title: '', location: 'France' },
    // IMG_9673.HEIC — convert to JPEG to display in browser
  ],

  greece: [
    { src: 'photos/greece/DSC_8573.JPEG', title: '', location: 'Greece' },
  ],

  hungary: [
    { src: 'photos/hungary/DSC_5445.JPEG', title: '', location: 'Hungary' },
  ],

  switzerland: [
    { src: 'photos/switzerland/DSC_7132.JPEG', title: '', location: 'Switzerland' },
    // IMG_5460.HEIC — convert to JPEG to display in browser
  ],

  socal: [
    // IMG_1891.HEIC — convert to JPEG to display in browser
    // IMG_2987.HEIC — convert to JPEG to display in browser
  ],

};

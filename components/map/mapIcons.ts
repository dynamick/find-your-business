import L from 'leaflet';
import { BusinessType } from '../../types';

// Raw SVG strings for icons to avoid needing ReactDOMServer or complex rendering
const barberIconSVG = `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.828 2.828M3 3l7.071 7.071m0 0L3 17.142M10.071 10.071l7.071 7.071" /></svg>`;
const supermarketIconSVG = `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>`;
const mechanicIconSVG = `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>`;
const pinIconSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="h-10 w-10 text-indigo-400 drop-shadow-lg"><path fill-rule="evenodd" d="M12 2.25c-3.443 0-6.25 2.807-6.25 6.25 0 4.418 5.48 10.514 6.25 11.494.341.442.959.442 1.3 0C14.77 19.014 20.25 12.918 20.25 8.5 20.25 5.057 17.443 2.25 12 2.25zM12 11a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" clip-rule="evenodd" /></svg>`;


const createIconFromSVG = (svg: string, className: string, size: L.PointTuple = [40, 40], anchor: L.PointTuple = [20, 20]): L.DivIcon => {
    return L.divIcon({
        html: `<div class="p-1.5 bg-gray-800 bg-opacity-70 rounded-full text-white flex items-center justify-center">${svg}</div>`,
        className: className,
        iconSize: size,
        iconAnchor: anchor,
    });
};

export const createBusinessIcon = (type: BusinessType): L.DivIcon => {
    switch (type) {
        case 'barber':
            return createIconFromSVG(barberIconSVG, 'business-icon-barber', [28, 28], [14, 14]);
        case 'supermarket':
            return createIconFromSVG(supermarketIconSVG, 'business-icon-supermarket', [28, 28], [14, 14]);
        case 'mechanic':
            return createIconFromSVG(mechanicIconSVG, 'business-icon-mechanic', [28, 28], [14, 14]);
        default:
            return createIconFromSVG('?', 'business-icon-default', [28, 28], [14, 14]);
    }
};

export const createPinIcon = (): L.DivIcon => {
    return L.divIcon({
        html: pinIconSVG,
        className: 'analysis-pin-icon',
        iconSize: [40, 40],
        iconAnchor: [20, 40], // Anchor at the bottom center of the pin
    });
};

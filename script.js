import {
	showToast,
	toRgbaString,
	rangeColorSettings,
	rgbaSettings,
	getRangeGradient
} from 'https://nadsondejesusalmeida.github.io/assets/scripts/index.js';

import {
	saveRgbaToLocalStorage,
	getRgbaFromLocalStorage,
	loadRgbaFromLocalStorage
} from './scripts/storage.js';

const rgbaControls = document.querySelectorAll('.rgba-control');
const rgbaDisplayText = document.getElementById('rgba-display-text');
const rgbaCopyButton = document.getElementById('rgba-copy-button');

rgbaControls.forEach((control, index) => {
	control.addEventListener('input', () => {
		saveRgbaToLocalStorage(rgbaControls);
		
		const rgbaControlDisplay = control.parentNode.querySelector('.light-type-value');
		
		const savedRgba = getRgbaFromLocalStorage(rgbaControls);
		const [ redLight, greenLight, blueLight, opacity ] = savedRgba;
		
		rgbaSettings.updateData({
			r: redLight.value,
			g: greenLight.value,
			b: blueLight.value,
			a: opacity.value
		});
		
		rangeColorSettings.value = control.value * savedRgba[index].rangeProgressColor;
		
		rgbaDisplayText.textContent = toRgbaString(rgbaSettings);
		
		control.style.backgroundImage = getRangeGradient(rangeColorSettings);
		
		rgbaControlDisplay.textContent = control.value;
		
		document.body.style.backgroundColor = toRgbaString(rgbaSettings);
	});
});

rgbaCopyButton.addEventListener('click', (event) => {
	const targetButton = event.currentTarget;
	targetButton.style.borderColor = '#00FF00';
	
	setTimeout(() => {
		targetButton.style.borderColor = 'transparent';
	}, 1500);
	
	navigator.clipboard.writeText(rgbaDisplayText.textContent);
	showToast('Copiado para a área de transferência!');
});

loadRgbaFromLocalStorage(rgbaControls, rgbaDisplayText);
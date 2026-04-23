import {Popup} from './Popup.ts';

document.addEventListener('DOMContentLoaded', () => {
	const app = document.querySelector<HTMLElement>('#app');

	if (app) {
		for (const id of ['A', 'B', 'C']) {
			new Popup(`Popup ${id}`, `<p style="margin:0">I am ${id}</p>`).render(app);
		}
	}
});

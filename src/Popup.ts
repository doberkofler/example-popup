export class Popup {
	static readonly #instances = new Set<Popup>();
	static #listenerRegistered = false;

	/**
	 * Registers a single shared document click listener for all instances.
	 * No-op if already registered.
	 */
	static #registerSharedListener(): void {
		if (Popup.#listenerRegistered) {
			return;
		}
		document.addEventListener('click', (e) => {
			for (const inst of Popup.#instances) {
				if (e.target instanceof Node && inst.#popup && !inst.#popup.contains(e.target)) {
					inst.#close();
				}
			}
		});
		Popup.#listenerRegistered = true;
	}

	#popup: HTMLElement | null = null;

	public readonly label: string;

	public readonly content: string;

	/**
	 * @param {string} label - Button label
	 * @param {string} content - Popup inner HTML
	 */
	public constructor(label: string, content: string) {
		this.label = label;
		this.content = content;
	}

	/** Closes this popup. */
	#close(): void {
		if (!this.#popup) {
			return;
		}
		this.#popup.style.display = 'none';
	}

	/**
	 * Toggles this popup. Closes all others before opening.
	 * @param {MouseEvent} e - The click event
	 */
	#toggle(e: MouseEvent): void {
		if (!this.#popup) {
			throw new Error('render() not called');
		}
		e.stopPropagation();
		const opening = this.#popup.style.display === 'none';
		if (opening) {
			for (const inst of Popup.#instances) {
				inst.#close();
			}
		}
		this.#popup.style.display = opening ? 'block' : 'none';
	}

	/**
	 * Renders the button and popup into the given container.
	 * @param {HTMLElement} container - The container element to render into
	 */
	public render(container: HTMLElement): void {
		if (this.#popup) {
			throw new Error('already rendered');
		}
		Popup.#registerSharedListener();

		const wrapper = document.createElement('div');
		wrapper.style.cssText = 'position: relative; display: inline-block;';

		const btn = document.createElement('button');
		btn.textContent = this.label;

		this.#popup = document.createElement('div');
		this.#popup.style.display = 'none';
		this.#popup.className = 'popup';
		this.#popup.innerHTML = this.content;

		btn.addEventListener('click', (e) => {
			this.#toggle(e);
		});
		wrapper.append(btn, this.#popup);
		container.append(wrapper);
		Popup.#instances.add(this);
	}
}

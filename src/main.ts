import { Plugin, Notice } from 'obsidian';

export default class MyPlugin extends Plugin {

	async onload() {

		this.addCommand({
			id: 'simple-chuunibyou',
			name: '厨二タイトル生成',
			callback: () => {

				const titles = [
					"漆黒の覚醒",
					"終焉の契約",
					"紅蓮の断罪",
					"虚無の幻想",
					"堕天の黙示録"
				];

				const random = titles[Math.floor(Math.random() * titles.length)];

				new Notice("生成されたタイトル: " + random);
			}
		});
	}
}

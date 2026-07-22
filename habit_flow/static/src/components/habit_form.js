import { Component, useProps, proxy, signal, t, onMounted } from "@odoo/owl";

const ICON_OPTIONS = ["😊", "📖", "🚶", "💧", "🌍", "🧘", "💪", "🎯", "📝"];

export class HabitForm extends Component {
	static template = "habit_flow.HabitForm";
	props = useProps({
		mode: t.string(),
		habit: t.object().optional(),
		onSave: t.function(),
	});

	setup() {
		this.iconOptions = ICON_OPTIONS;
		this.draft = proxy({
			name: this.props.habit?.name || "",
			icon: this.props.habit?.icon || this.iconOptions[0],
			tagsText: this.props.habit?.tags?.join(", ") || "",
		});
		this.nameError = signal("");

		this.inputRef = signal.ref()
		onMounted(() => {
			this.inputRef().focus();
		})
	}

	get title() {
		return this.props.mode === "edit" ? "Edit Habit" : "New Habit";
	}

	get submitLabel() {
		return this.props.mode === "edit" ? "Update Habit" : "Save Habit";
	}

	onSubmit(ev) {
		ev.preventDefault();

		const name = this.draft.name.trim();
		if (!name) {
			this.nameError.set("Name is required.");
			return;
		}

		this.nameError.set("");
		this.props.onSave({
			name,
			icon: this.draft.icon,
			tags: this.draft.tagsText ? this.draft.tagsText.split(",") : [],
		});
		this.resetDraft();
	}

	resetDraft() {
		this.draft.name = "";
		this.draft.icon = this.iconOptions[0];
		this.draft.tagsText = "";
		this.nameError.set("");
	}
}

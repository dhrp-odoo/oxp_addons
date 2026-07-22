import { Component, useProps, t } from "@odoo/owl";

export class HabitCard extends Component {
	static template = "habit_flow.HabitCard";
	props = useProps({
		habit: t.object(),
		progress: t.object(),
		onToggleToday: t.function(),
		onEdit: t.function(),
		onDelete: t.function(),
	});
}

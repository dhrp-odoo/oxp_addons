import { Component, useProps, providePlugins, usePlugin } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { ControlPanel } from "@web/search/control_panel/control_panel";
import { standardActionServiceProps } from "@web/webclient/actions/action_service";
import { HabitStorePlugin } from "../plugins/habit_store_plugin";
import { HabitForm } from "./habit_form";
import { HabitCard } from "./habit_card";

export class HabitFlowAction extends Component {
	static template = "habit_flow.HabitFlowAction";
	static components = { ControlPanel, HabitForm, HabitCard };
	props = useProps({ ...standardActionServiceProps });

	setup() {
		providePlugins([HabitStorePlugin]);
		this.store = usePlugin(HabitStorePlugin);
	}

	onSaveHabit(values) {
		const editingHabitId = this.store.editingHabitId();
		if (editingHabitId) {
			this.store.updateHabit(editingHabitId, values);
		} else {
			this.store.addHabit(values);
		}
	}
}

registry.category("actions").add("action_habit_flow", HabitFlowAction);

import { Component, useProps, providePlugins, usePlugin } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { ControlPanel } from "@web/search/control_panel/control_panel";
import { standardActionServiceProps } from "@web/webclient/actions/action_service";
import { HabitStorePlugin } from "../plugins/habit_store_plugin";

export class HabitFlowAction extends Component {
	static template = "habit_flow.HabitFlowAction";
	static components = { ControlPanel };
	props = useProps({ ...standardActionServiceProps });

	setup() {
		providePlugins([HabitStorePlugin]);
		this.store = usePlugin(HabitStorePlugin);
	}
}

registry.category("actions").add("action_habit_flow", HabitFlowAction);

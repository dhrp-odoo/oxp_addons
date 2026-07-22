import { Component, useProps } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { standardActionServiceProps } from "@web/webclient/actions/action_service";

export class HabitFlowAction extends Component {
	static template = "habit_flow.HabitFlowAction";
	static components = {};
	props = useProps({ ...standardActionServiceProps });

	setup() {}
}

registry.category("actions").add("action_habit_flow", HabitFlowAction);

package models

const UNLIMITED = -1      //nolint:revive
const CUSTOM_PRICING = -1 //nolint:revive

type PlanLimits struct {
	MaxRepositories      int
	MaxWorkflowsPerMonth int
	PriceMonthlyCents    int
}

var PlanConfigs = map[string]PlanLimits{
	"free": {
		MaxRepositories:      5,
		MaxWorkflowsPerMonth: 100,
		PriceMonthlyCents:    0,
	},
	"pro": {
		MaxRepositories:      15,
		MaxWorkflowsPerMonth: 1000,
		PriceMonthlyCents:    1500, // $15.00
	},
	"team": {
		MaxRepositories:      UNLIMITED,
		MaxWorkflowsPerMonth: 5000,
		PriceMonthlyCents:    4900, // $49.00
	},
	"enterprise": {
		MaxRepositories:      UNLIMITED,
		MaxWorkflowsPerMonth: UNLIMITED,
		PriceMonthlyCents:    CUSTOM_PRICING, // Contact Us
	},
}

// GetPlanLimits returns the limits for a given plan name (defaults to free if not found)
func GetPlanLimits(planName string) PlanLimits {
	if limits, exists := PlanConfigs[planName]; exists {
		return limits
	}
	return PlanConfigs["free"]
}

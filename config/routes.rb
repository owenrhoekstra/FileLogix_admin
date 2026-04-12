Rails.application.routes.draw do
  get "up" => "rails/health#show", as: :rails_health_check

  root "dashboard#index"
  get "/dashboard", to: "dashboard#index"
  get '*path', to: 'dashboard#index', constraints: ->(req) { !req.xhr? && req.format.html? }
end
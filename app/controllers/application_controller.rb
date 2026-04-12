class ApplicationController < ActionController::Base
  allow_browser versions: :modern
  helper :all
end
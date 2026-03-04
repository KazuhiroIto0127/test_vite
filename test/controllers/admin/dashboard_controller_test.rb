require "test_helper"

class Admin::DashboardControllerTest < ActionDispatch::IntegrationTest
  test "should get index" do
    get admin_root_url
    assert_response :success
    assert_match "Admin Dashboard", @response.body
  end
end

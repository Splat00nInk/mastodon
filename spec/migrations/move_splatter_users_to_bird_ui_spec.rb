# frozen_string_literal: true

require 'rails_helper'
require_relative '../../db/post_migrate/20261203000000_move_splatter_users_to_bird_ui'

RSpec.describe MoveSplatterUsersToBirdUi do
  it 'moves each explicit skin, preserves other preferences, and can be retried or rolled back' do
    users = %w(splatter-default splatfest-default mastodon).map do |skin|
      Fabricate(:user).tap do |user|
        user.settings.update(:skin => skin, 'web.theme_color' => 'alterna', :visible_reactions => 4)
        user.save!
      end
    end

    2.times { described_class.new.up }

    expect(users.map { |user| user.reload.setting_skin }).to eq %w(bird-ui-splatter-default bird-ui-splatfest-default mastodon)
    expect(users.map(&:setting_theme_color)).to all(eq('alterna'))
    expect(users.map(&:setting_visible_reactions)).to all(eq(4))

    described_class.new.down
    expect(users.map { |user| user.reload.setting_skin }).to eq %w(splatter-default splatfest-default mastodon)
  end

  it 'moves users inheriting a custom site skin and keeps the site background' do
    user = Fabricate(:user)
    Setting.skin = 'splatfest-default'
    Setting.theme_color = 'raiders'

    described_class.new.up

    expect(user.reload.setting_skin).to eq 'bird-ui-splatfest-default'
    expect(user.settings.as_json).to_not have_key(:skin)
    expect(Setting.theme_color).to eq 'raiders'
  end
end

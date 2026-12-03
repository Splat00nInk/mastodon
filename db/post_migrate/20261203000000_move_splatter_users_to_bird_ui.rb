# frozen_string_literal: true

class MoveSplatterUsersToBirdUi < ActiveRecord::Migration[8.1]
  disable_ddl_transaction!

  class MigrationUser < ApplicationRecord
    self.table_name = 'users'
  end

  SKINS = {
    'splatter-default' => 'bird-ui-splatter-default',
    'splatfest-default' => 'bird-ui-splatfest-default',
  }.freeze

  def up
    move_skins(SKINS)
  end

  def down
    move_skins(SKINS.invert)
  end

  private

  def move_skins(mapping)
    mapping.each do |old_skin, new_skin|
      # User settings are JSON stored in a text column. Update only the skin
      # so concurrent changes to the background or other preferences survive.
      MigrationUser.where("NULLIF(settings, '')::jsonb ->> 'skin' = ?", old_skin).in_batches do |users|
        users.update_all(["settings = jsonb_set(settings::jsonb, '{skin}', to_jsonb(?::text))::text", new_skin])
      end
    end

    # Users with no explicit skin inherit the site setting. Use its normal
    # writer so other processes also see the new value in the settings cache.
    setting = Setting.find_by(var: 'skin')
    setting&.with_lock do
      setting.update!(value: mapping.fetch(setting.value)) if mapping.key?(setting.value)
    end
  end
end

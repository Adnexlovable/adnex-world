export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      admin_activity: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          detail: Json
          entity: string
          entity_id: string | null
          id: string
          summary: string
        }
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          detail?: Json
          entity: string
          entity_id?: string | null
          id?: string
          summary: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          detail?: Json
          entity?: string
          entity_id?: string | null
          id?: string
          summary?: string
        }
        Relationships: []
      }
      admin_brands: {
        Row: {
          created_at: string
          description: string | null
          hero_image: string | null
          id: string
          kind: string
          logo: string | null
          name: string
          published: boolean
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          hero_image?: string | null
          id?: string
          kind: string
          logo?: string | null
          name: string
          published?: boolean
          slug: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          hero_image?: string | null
          id?: string
          kind?: string
          logo?: string | null
          name?: string
          published?: boolean
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      admin_products: {
        Row: {
          brand: string | null
          category: string | null
          color: string | null
          cover_image: string | null
          created_at: string
          created_by: string | null
          description: string | null
          features: NonNullable<Json>
          id: string
          images: NonNullable<Json>
          kind: string
          long_description: string | null
          model: string | null
          options: NonNullable<Json>
          price: number | null
          published: boolean
          slug: string
          specs: NonNullable<Json>
          status: string
          title: string
          updated_at: string
          variants: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          brand?: string | null
          category?: string | null
          color?: string | null
          cover_image?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          features?: NonNullable<Json>
          id?: string
          images?: NonNullable<Json>
          kind: string
          long_description?: string | null
          model?: string | null
          options?: NonNullable<Json>
          price?: number | null
          published?: boolean
          slug: string
          specs?: NonNullable<Json>
          status?: string
          title: string
          updated_at?: string
          variants?: NonNullable<Json>
        }
        Update: {
          brand?: string | null
          category?: string | null
          color?: string | null
          cover_image?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          features?: NonNullable<Json>
          id?: string
          images?: NonNullable<Json>
          kind?: string
          long_description?: string | null
          model?: string | null
          options?: NonNullable<Json>
          price?: number | null
          published?: boolean
          slug?: string
          specs?: NonNullable<Json>
          status?: string
          title?: string
          updated_at?: string
          variants?: NonNullable<Json>
        }
        Relationships: []
      }
      category_clicks: {
        Row: {
          category_id: string
          category_name: string
          created_at: string
          id: string
          source_path: string | null
        }
        ComputedFields: never
        Insert: {
          category_id: string
          category_name: string
          created_at?: string
          id?: string
          source_path?: string | null
        }
        Update: {
          category_id?: string
          category_name?: string
          created_at?: string
          id?: string
          source_path?: string | null
        }
        Relationships: []
      }
      customer_orders: {
        Row: {
          admin_notes: string | null
          category: string | null
          created_at: string
          currency: string
          customer_notes: string | null
          delivery_address: string
          id: string
          order_code: string
          phone_whatsapp: string
          product_id: string | null
          product_name: string
          quantity: number
          status: string
          unit_price: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
          admin_notes?: string | null
          category?: string | null
          created_at?: string
          currency?: string
          customer_notes?: string | null
          delivery_address: string
          id?: string
          order_code?: string
          phone_whatsapp: string
          product_id?: string | null
          product_name: string
          quantity?: number
          status?: string
          unit_price?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          admin_notes?: string | null
          category?: string | null
          created_at?: string
          currency?: string
          customer_notes?: string | null
          delivery_address?: string
          id?: string
          order_code?: string
          phone_whatsapp?: string
          product_id?: string | null
          product_name?: string
          quantity?: number
          status?: string
          unit_price?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      customer_profiles: {
        Row: {
          address_line: string
          area_city: string
          company_name: string | null
          country: string
          created_at: string
          email: string
          full_name: string
          id_number: string
          id_type: string
          last_login_at: string | null
          phone_whatsapp: string
          updated_at: string
          user_id: string
        }
        Insert: {
          address_line: string
          area_city: string
          company_name?: string | null
          country?: string
          created_at?: string
          email: string
          full_name: string
          id_number: string
          id_type: string
          last_login_at?: string | null
          phone_whatsapp: string
          updated_at?: string
          user_id: string
        }
        Update: {
          address_line?: string
          area_city?: string
          company_name?: string | null
          country?: string
          created_at?: string
          email?: string
          full_name?: string
          id_number?: string
          id_type?: string
          last_login_at?: string | null
          phone_whatsapp?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      homepage_content: {
        Row: {
          about_p1: string | null
          about_p2: string | null
          contact_email: string | null
          featured_note: string | null
          hero_cta1: string | null
          hero_cta2: string | null
          hero_desktop_image: string | null
          hero_h1: string | null
          hero_mobile_image: string | null
          hero_subtitle: string | null
          hero_tag: string | null
          id: string
          machinery_intro: string | null
          owner_name: string | null
          phone: string | null
          social_links: string | null
          updated_at: string
          whatsapp: string | null
        }
        Insert: {
          about_p1?: string | null
          about_p2?: string | null
          contact_email?: string | null
          featured_note?: string | null
          hero_cta1?: string | null
          hero_cta2?: string | null
          hero_desktop_image?: string | null
          hero_h1?: string | null
          hero_mobile_image?: string | null
          hero_subtitle?: string | null
          hero_tag?: string | null
          id?: string
          machinery_intro?: string | null
          owner_name?: string | null
          phone?: string | null
          social_links?: string | null
          updated_at?: string
          whatsapp?: string | null
        }
        Update: {
          about_p1?: string | null
          about_p2?: string | null
          contact_email?: string | null
          featured_note?: string | null
          hero_cta1?: string | null
          hero_cta2?: string | null
          hero_desktop_image?: string | null
          hero_h1?: string | null
          hero_mobile_image?: string | null
          hero_subtitle?: string | null
          hero_tag?: string | null
          id?: string
          machinery_intro?: string | null
          owner_name?: string | null
          phone?: string | null
          social_links?: string | null
          updated_at?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      leads: {
        Row: {
          company: string | null
          created_at: string
          email: string
          id: string
          name: string
          phone: string
          source_path: string | null
          subject: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string
          email: string
          id?: string
          name: string
          phone: string
          source_path?: string | null
          subject?: string | null
          updated_at?: string
        }
        Update: {
          company?: string | null
          created_at?: string
          email?: string
          id?: string
          name?: string
          phone?: string
          source_path?: string | null
          subject?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      lease_applications: {
        Row: {
          admin_note: string | null
          amount_omr: number
          asset_class: string
          asset_description: string | null
          company: string
          created_at: string
          id: string
          notes: string | null
          status: string
          term_months: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          amount_omr: number
          asset_class: string
          asset_description?: string | null
          company: string
          created_at?: string
          id?: string
          notes?: string | null
          status?: string
          term_months: number
          updated_at?: string
          user_id?: string
        }
        Update: {
          admin_note?: string | null
          amount_omr?: number
          asset_class?: string
          asset_description?: string | null
          company?: string
          created_at?: string
          id?: string
          notes?: string | null
          status?: string
          term_months?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      partner_leads: {
        Row: {
          company: string
          corporate_title: string | null
          country: string
          created_at: string
          email: string
          follow_up_note: string | null
          follow_up_status: string
          full_name: string
          id: string
          linkedin_url: string | null
          message: string | null
          source_path: string | null
          updated_at: string
          vertical: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          company: string
          corporate_title?: string | null
          country: string
          created_at?: string
          email: string
          follow_up_note?: string | null
          follow_up_status?: string
          full_name: string
          id?: string
          linkedin_url?: string | null
          message?: string | null
          source_path?: string | null
          updated_at?: string
          vertical: string
          whatsapp: string
        }
        Update: {
          company?: string
          corporate_title?: string | null
          country?: string
          created_at?: string
          email?: string
          follow_up_note?: string | null
          follow_up_status?: string
          full_name?: string
          id?: string
          linkedin_url?: string | null
          message?: string | null
          source_path?: string | null
          updated_at?: string
          vertical?: string
          whatsapp?: string
        }
        Relationships: []
      }
      product_revisions: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          note: string | null
          product_id: string
          snapshot: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          note?: string | null
          product_id: string
          snapshot: NonNullable<Json>
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          note?: string | null
          product_id?: string
          snapshot?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "product_revisions_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "admin_products"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string | null
          email: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          email?: string | null
          id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
        }
        Relationships: []
      }
      reviews: {
        Row: {
          body: string
          company: string | null
          created_at: string
          id: string
          name: string
          published: boolean
          rating: number
        }
        ComputedFields: never
        Insert: {
          body: string
          company?: string | null
          created_at?: string
          id?: string
          name: string
          published?: boolean
          rating: number
        }
        Update: {
          body?: string
          company?: string | null
          created_at?: string
          id?: string
          name?: string
          published?: boolean
          rating?: number
        }
        Relationships: []
      }
      site_visits: {
        Row: {
          created_at: string
          device_type: string
          id: string
          page_title: string | null
          path: string
          referrer: string | null
          session_id: string
          user_id: string | null
          visitor_name: string | null
        }
        Insert: {
          created_at?: string
          device_type?: string
          id?: string
          page_title?: string | null
          path: string
          referrer?: string | null
          session_id: string
          user_id?: string | null
          visitor_name?: string | null
        }
        Update: {
          created_at?: string
          device_type?: string
          id?: string
          page_title?: string | null
          path?: string
          referrer?: string | null
          session_id?: string
          user_id?: string | null
          visitor_name?: string | null
        }
        Relationships: []
      }
      seo_settings: {
        Row: {
          description: string
          id: string
          image_url: string
          og_description: string
          og_title: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          description?: string
          id: string
          image_url?: string
          og_description?: string
          og_title?: string
          title?: string
          updated_at?: string
        }
        Update: {
          description?: string
          id?: string
          image_url?: string
          og_description?: string
          og_title?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_published_product_image: { Args: { _path: string }; Returns: boolean }
    }
    Enums: {
      app_role: "super_admin" | "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["super_admin", "admin", "user"],
    },
  },
} as const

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
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      account_access: {
        Row: {
          active: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          user_id: string
        }
        Update: {
          active?: boolean
          user_id?: string
        }
        Relationships: []
      }
      albums: {
        Row: {
          cover_image_url: string | null
          created_at: string
          description: string | null
          gallery_id: string | null
          id: string
          sort_order: number | null
          title: string
        }
        ComputedFields: never
        Insert: {
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          gallery_id?: string | null
          id?: string
          sort_order?: number | null
          title: string
        }
        Update: {
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          gallery_id?: string | null
          id?: string
          sort_order?: number | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "albums_gallery_id_fkey"
            columns: ["gallery_id"]
            isOneToOne: false
            referencedRelation: "galleries"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          created_at: string
          description: string | null
          icon: string | null
          id: string
          name: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          name: string
          slug: string
        }
        Update: {
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          name?: string
          slug?: string
        }
        Relationships: []
      }
      client_preview_links: {
        Row: {
          access_token: string
          client_email: string | null
          client_name: string | null
          comment_allowed: boolean | null
          created_at: string
          download_allowed: boolean | null
          expires_at: string | null
          gallery_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          client_email?: string | null
          client_name?: string | null
          comment_allowed?: boolean | null
          created_at?: string
          download_allowed?: boolean | null
          expires_at?: string | null
          gallery_id: string
          id?: string
        }
        Update: {
          access_token?: string
          client_email?: string | null
          client_name?: string | null
          comment_allowed?: boolean | null
          created_at?: string
          download_allowed?: boolean | null
          expires_at?: string | null
          gallery_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_preview_links_gallery_id_fkey"
            columns: ["gallery_id"]
            isOneToOne: false
            referencedRelation: "galleries"
            referencedColumns: ["id"]
          },
        ]
      }
      comments: {
        Row: {
          comment: string
          created_at: string
          id: string
          media_item_id: string | null
          user_name: string | null
        }
        ComputedFields: never
        Insert: {
          comment: string
          created_at?: string
          id?: string
          media_item_id?: string | null
          user_name?: string | null
        }
        Update: {
          comment?: string
          created_at?: string
          id?: string
          media_item_id?: string | null
          user_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "comments_media_item_id_fkey"
            columns: ["media_item_id"]
            isOneToOne: false
            referencedRelation: "media_items"
            referencedColumns: ["id"]
          },
        ]
      }
      consultation_requests: {
        Row: {
          company: string | null
          created_at: string
          email: string
          id: string
          interest: string | null
          name: string
          notes: string | null
          package: string | null
          phone: string | null
          preferred_date: string | null
          service: string | null
          source: string
          status: string
          tier: string | null
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string
          email: string
          id?: string
          interest?: string | null
          name: string
          notes?: string | null
          package?: string | null
          phone?: string | null
          preferred_date?: string | null
          service?: string | null
          source?: string
          status?: string
          tier?: string | null
        }
        Update: {
          company?: string | null
          created_at?: string
          email?: string
          id?: string
          interest?: string | null
          name?: string
          notes?: string | null
          package?: string | null
          phone?: string | null
          preferred_date?: string | null
          service?: string | null
          source?: string
          status?: string
          tier?: string | null
        }
        Relationships: []
      }
      contact_enquiries: {
        Row: {
          consent: boolean
          created_at: string
          delivery_status: string
          email: string
          full_name: string
          id: string
          idempotency_key: string
          message: string
          organisation: string | null
          phone: string | null
          recipient_email: string | null
          service: string
          status: string
          subject: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          consent?: boolean
          created_at?: string
          delivery_status?: string
          email: string
          full_name: string
          id?: string
          idempotency_key: string
          message: string
          organisation?: string | null
          phone?: string | null
          recipient_email?: string | null
          service: string
          status?: string
          subject: string
          updated_at?: string
        }
        Update: {
          consent?: boolean
          created_at?: string
          delivery_status?: string
          email?: string
          full_name?: string
          id?: string
          idempotency_key?: string
          message?: string
          organisation?: string | null
          phone?: string | null
          recipient_email?: string | null
          service?: string
          status?: string
          subject?: string
          updated_at?: string
        }
        Relationships: []
      }
      contact_submission_attempts: {
        Row: {
          created_at: string
          id: string
          ip_hash: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          ip_hash: string
        }
        Update: {
          created_at?: string
          id?: string
          ip_hash?: string
        }
        Relationships: []
      }
      downloads: {
        Row: {
          downloaded_at: string
          id: string
          media_item_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          downloaded_at?: string
          id?: string
          media_item_id?: string | null
          user_id?: string | null
        }
        Update: {
          downloaded_at?: string
          id?: string
          media_item_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "downloads_media_item_id_fkey"
            columns: ["media_item_id"]
            isOneToOne: false
            referencedRelation: "media_items"
            referencedColumns: ["id"]
          },
        ]
      }
      galleries: {
        Row: {
          category_id: string | null
          cover_image_url: string | null
          created_at: string
          created_by: string | null
          description: string | null
          featured: boolean
          id: string
          project_id: string | null
          slug: string
          status: string
          title: string
          updated_at: string
          visibility: string
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          cover_image_url?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          featured?: boolean
          id?: string
          project_id?: string | null
          slug: string
          status?: string
          title: string
          updated_at?: string
          visibility?: string
        }
        Update: {
          category_id?: string | null
          cover_image_url?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          featured?: boolean
          id?: string
          project_id?: string | null
          slug?: string
          status?: string
          title?: string
          updated_at?: string
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "galleries_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "galleries_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      insights_articles: {
        Row: {
          author_name: string
          body: string
          category: string
          created_at: string
          created_by: string | null
          excerpt: string
          featured: boolean
          featured_image_alt: string | null
          featured_image_url: string | null
          id: string
          published_at: string | null
          related_slugs: string[]
          seo_description: string | null
          seo_title: string | null
          slug: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_name?: string
          body?: string
          category: string
          created_at?: string
          created_by?: string | null
          excerpt?: string
          featured?: boolean
          featured_image_alt?: string | null
          featured_image_url?: string | null
          id?: string
          published_at?: string | null
          related_slugs?: string[]
          seo_description?: string | null
          seo_title?: string | null
          slug: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          author_name?: string
          body?: string
          category?: string
          created_at?: string
          created_by?: string | null
          excerpt?: string
          featured?: boolean
          featured_image_alt?: string | null
          featured_image_url?: string | null
          id?: string
          published_at?: string | null
          related_slugs?: string[]
          seo_description?: string | null
          seo_title?: string | null
          slug?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      invoice_businesses: {
        Row: {
          created_at: string
          data: NonNullable<Json>
          id: string
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          name: string
          user_id?: string
        }
        Update: {
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      invoice_customers: {
        Row: {
          created_at: string
          data: NonNullable<Json>
          id: string
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          name: string
          user_id?: string
        }
        Update: {
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      invoice_sequences: {
        Row: {
          last_value: number
          prefix: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          last_value?: number
          prefix: string
          user_id: string
        }
        Update: {
          last_value?: number
          prefix?: string
          user_id?: string
        }
        Relationships: []
      }
      invoices: {
        Row: {
          amount_paid: number
          created_at: string
          currency: string
          customer_name: string
          data: NonNullable<Json>
          due_date: string | null
          id: string
          issue_date: string
          number: string
          prefix: string
          status: string
          total: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_paid?: number
          created_at?: string
          currency?: string
          customer_name?: string
          data?: NonNullable<Json>
          due_date?: string | null
          id?: string
          issue_date?: string
          number?: string
          prefix?: string
          status?: string
          total?: number
          updated_at?: string
          user_id?: string
        }
        Update: {
          amount_paid?: number
          created_at?: string
          currency?: string
          customer_name?: string
          data?: NonNullable<Json>
          due_date?: string | null
          id?: string
          issue_date?: string
          number?: string
          prefix?: string
          status?: string
          total?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      media_items: {
        Row: {
          album_id: string | null
          caption: string | null
          category_id: string | null
          created_at: string
          download_allowed: boolean
          featured: boolean
          file_type: string
          file_url: string
          gallery_id: string | null
          id: string
          project_id: string | null
          tags: string[] | null
          thumbnail_url: string | null
          title: string | null
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          album_id?: string | null
          caption?: string | null
          category_id?: string | null
          created_at?: string
          download_allowed?: boolean
          featured?: boolean
          file_type?: string
          file_url: string
          gallery_id?: string | null
          id?: string
          project_id?: string | null
          tags?: string[] | null
          thumbnail_url?: string | null
          title?: string | null
          uploaded_by?: string | null
        }
        Update: {
          album_id?: string | null
          caption?: string | null
          category_id?: string | null
          created_at?: string
          download_allowed?: boolean
          featured?: boolean
          file_type?: string
          file_url?: string
          gallery_id?: string | null
          id?: string
          project_id?: string | null
          tags?: string[] | null
          thumbnail_url?: string | null
          title?: string | null
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "media_items_album_id_fkey"
            columns: ["album_id"]
            isOneToOne: false
            referencedRelation: "albums"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "media_items_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "media_items_gallery_id_fkey"
            columns: ["gallery_id"]
            isOneToOne: false
            referencedRelation: "galleries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "media_items_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      partnerships: {
        Row: {
          activity: string | null
          category: string | null
          created_at: string
          description: string | null
          external_url: string | null
          featured: boolean
          id: string
          image_url: string | null
          logo_url: string | null
          name: string
          partnership_year: number | null
          publication_permission: boolean
          relationship_type: string
          slug: string
          sort_order: number
          status: string
          updated_at: string
          verified: boolean
          verified_at: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          activity?: string | null
          category?: string | null
          created_at?: string
          description?: string | null
          external_url?: string | null
          featured?: boolean
          id?: string
          image_url?: string | null
          logo_url?: string | null
          name: string
          partnership_year?: number | null
          publication_permission?: boolean
          relationship_type?: string
          slug: string
          sort_order?: number
          status?: string
          updated_at?: string
          verified?: boolean
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          activity?: string | null
          category?: string | null
          created_at?: string
          description?: string | null
          external_url?: string | null
          featured?: boolean
          id?: string
          image_url?: string | null
          logo_url?: string | null
          name?: string
          partnership_year?: number | null
          publication_permission?: boolean
          relationship_type?: string
          slug?: string
          sort_order?: number
          status?: string
          updated_at?: string
          verified?: boolean
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string | null
          full_name: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
        }
        Relationships: []
      }
      project_media: {
        Row: {
          alt_text: string
          caption: string
          created_at: string
          file_url: string
          id: string
          media_type: string
          project_id: string
          publication_permission: boolean
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          alt_text?: string
          caption?: string
          created_at?: string
          file_url: string
          id?: string
          media_type?: string
          project_id: string
          publication_permission?: boolean
          sort_order?: number
        }
        Update: {
          alt_text?: string
          caption?: string
          created_at?: string
          file_url?: string
          id?: string
          media_type?: string
          project_id?: string
          publication_permission?: boolean
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "project_media_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          archived: boolean
          artwork_group: string
          browse_category: string
          client_name: string | null
          content: string | null
          cover_image_url: string | null
          created_at: string
          date_completed: string | null
          description: string | null
          division: string | null
          external_url: string | null
          featured: boolean
          id: string
          image_alt: string | null
          name: string
          partnership_id: string | null
          project_kind: string
          project_type: string | null
          project_year: number | null
          publication_permission: boolean
          published: boolean
          relationship_type: string
          slug: string
          sort_order: number
          status: string | null
          summary: string | null
          updated_at: string
          work_delivered: string
        }
        ComputedFields: never
        Insert: {
          archived?: boolean
          artwork_group?: string
          browse_category?: string
          client_name?: string | null
          content?: string | null
          cover_image_url?: string | null
          created_at?: string
          date_completed?: string | null
          description?: string | null
          division?: string | null
          external_url?: string | null
          featured?: boolean
          id?: string
          image_alt?: string | null
          name: string
          partnership_id?: string | null
          project_kind?: string
          project_type?: string | null
          project_year?: number | null
          publication_permission?: boolean
          published?: boolean
          relationship_type?: string
          slug: string
          sort_order?: number
          status?: string | null
          summary?: string | null
          updated_at?: string
          work_delivered?: string
        }
        Update: {
          archived?: boolean
          artwork_group?: string
          browse_category?: string
          client_name?: string | null
          content?: string | null
          cover_image_url?: string | null
          created_at?: string
          date_completed?: string | null
          description?: string | null
          division?: string | null
          external_url?: string | null
          featured?: boolean
          id?: string
          image_alt?: string | null
          name?: string
          partnership_id?: string | null
          project_kind?: string
          project_type?: string | null
          project_year?: number | null
          publication_permission?: boolean
          published?: boolean
          relationship_type?: string
          slug?: string
          sort_order?: number
          status?: string | null
          summary?: string | null
          updated_at?: string
          work_delivered?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_partnership_id_fkey"
            columns: ["partnership_id"]
            isOneToOne: false
            referencedRelation: "partnerships"
            referencedColumns: ["id"]
          },
        ]
      }
      publication_evidence: {
        Row: {
          file_url: string | null
          id: string
          notes: string
          partnership_id: string | null
          project_id: string | null
        }
        ComputedFields: never
        Insert: {
          file_url?: string | null
          id?: string
          notes?: string
          partnership_id?: string | null
          project_id?: string | null
        }
        Update: {
          file_url?: string | null
          id?: string
          notes?: string
          partnership_id?: string | null
          project_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "publication_evidence_partnership_id_fkey"
            columns: ["partnership_id"]
            isOneToOne: false
            referencedRelation: "partnerships"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "publication_evidence_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      site_content: {
        Row: {
          data: NonNullable<Json>
          is_public: boolean
          key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          data?: NonNullable<Json>
          is_public?: boolean
          key: string
          updated_at?: string
        }
        Update: {
          data?: NonNullable<Json>
          is_public?: boolean
          key?: string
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
      account_is_active: { Args: { _user_id: string }; Returns: boolean }
      client_preview_can_access: {
        Args: { p_media_item_id: string; p_token: string }
        Returns: boolean
      }
      get_client_preview: { Args: { p_token: string }; Returns: Json }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      insert_client_comment: {
        Args: {
          p_comment: string
          p_media_item_id: string
          p_token: string
          p_user_name: string
        }
        Returns: string
      }
    }
    Enums: {
      app_role:
        | "admin"
        | "editor"
        | "client_viewer"
        | "super_admin"
        | "standard_user"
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
      app_role: [
        "admin",
        "editor",
        "client_viewer",
        "super_admin",
        "standard_user",
      ],
    },
  },
} as const

//! Pure-Rust catalog, watchlist, and daily quest logic for the @savoolii landing page.

pub const CHANNEL_NAME: &str = "savoolii";
pub const HANDLE: &str = "@savoolii";
pub const TAGLINE: &str = "hey oolii gang! welcome to da channel :p";
pub const CHANNEL_ID: &str = "UCREYeC4bGvSfgDouWL4uSJw";
pub const CHANNEL_URL: &str = "https://youtube.com/@savoolii?si=s37j_c0xAWDcTLxB";
pub const TWITCH_URL: &str = "https://www.twitch.tv/savoolii";
pub const TIKTOK_URL: &str = "https://www.tiktok.com/@savoolii";
pub const INSTAGRAM_URL: &str = "https://www.instagram.com/savooliii";
pub const DISCORD_URL: &str = "https://discord.gg/cXGVd2qH5F";

pub const CATEGORIES: &[&str] = &[
    "All",
    "World of Warcraft",
    "Playthroughs",
    "Community & Charity",
];

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct VideoEntry {
    pub id: u32,
    pub video_id: &'static str,
    pub title: &'static str,
    pub category: &'static str,
    pub published: &'static str,
    pub duration_mins: u32,
    pub summary: &'static str,
}

pub const VIDEOS: &[VideoEntry] = &[
    VideoEntry {
        id: 1,
        video_id: "PyMFgHLBTVg",
        title: "✨FIRST TIME WOW PLAYER✨NEW DUNGEON✨EP 6✨",
        category: "World of Warcraft",
        published: "2026-12-14",
        duration_mins: 145,
        summary: "First-time World of Warcraft dungeon run with the oolii gang — episode 6.",
    },
    VideoEntry {
        id: 2,
        video_id: "2e1WtJtknjg",
        title: "✨DOING FUN DAILIES✨",
        category: "World of Warcraft",
        published: "2026-12-21",
        duration_mins: 110,
        summary: "Cozy dailies, quests, and hanging out with chat.",
    },
    VideoEntry {
        id: 3,
        video_id: "FjAHs-0AYhQ",
        title: "link might be one of us 🙂‍↕️ #lonk #zeldamovie #wowforever",
        category: "World of Warcraft",
        published: "2026-12-15",
        duration_mins: 1,
        summary: "Quick Short mixing Zelda movie hype and WoW energy.",
    },
    VideoEntry {
        id: 4,
        video_id: "S9RkL32oGMI",
        title: "✨FULL PLAYTHROUGH OF SILKSONG DLC✨",
        category: "Playthroughs",
        published: "2026-12-13",
        duration_mins: 190,
        summary: "Full Silksong DLC playthrough packed with boss fights and exploration.",
    },
    VideoEntry {
        id: 5,
        video_id: "ooGirEpM9Ds",
        title: "✨FIRST PLAYTHROUGH OF PHANTOM BLADE ZERO✨VILLAGE OF LU✨",
        category: "Playthroughs",
        published: "2026-12-09",
        duration_mins: 135,
        summary: "First look and playthrough of Phantom Blade Zero in the Village of Lu.",
    },
    VideoEntry {
        id: 6,
        video_id: "ClUmkQFAGZM",
        title: "✨JINGLE BELLES CHARITY STREAM✨GAMERS OUTREACH✨",
        category: "Community & Charity",
        published: "2026-12-16",
        duration_mins: 180,
        summary: "Holiday charity stream supporting Gamers Outreach with the community.",
    },
    VideoEntry {
        id: 7,
        video_id: "k6KoBJUEjr0",
        title: "✨EPIC GAME NIGHT WITH SQUEEKAH AND CHAT✨",
        category: "Community & Charity",
        published: "2026-12-12",
        duration_mins: 125,
        summary: "Chaotic community game night with Squeekah and chat.",
    },
    VideoEntry {
        id: 8,
        video_id: "nXN3cSMFjaQ",
        title: "✨LIGHTING UP THE TOWN FOR CHRISTMAS!!✨",
        category: "Community & Charity",
        published: "2026-12-17",
        duration_mins: 95,
        summary: "Festive holiday stream decorating and lighting up the town.",
    },
];

pub const QUESTS: &[&str] = &[
    "Run a cozy WoW dungeon or knock out your daily quests with chat ✨",
    "Retry a tough Silksong boss without tilting — hydrate after every attempt!",
    "Drop a 'hey oolii gang!' in the Discord and share your current game screenshot",
    "Queue up a 2+ hour playthrough VOD for late-night background vibes",
    "Do a quick 5-minute stretch & water check before starting your next match",
    "Support a charity stream or shout out a small creator in chat today 💜",
    "Explore a brand-new indie demo just like Phantom Blade Zero",
    "Host an impromptu game night with friends and keep the cozy chaos going :p",
];

/// Filters videos by category ("All" or empty returns all) and case-insensitive substring query.
pub fn filter_videos(category: &str, query: &str) -> Vec<&'static VideoEntry> {
    let q = query.trim().to_ascii_lowercase();
    VIDEOS
        .iter()
        .filter(|v| {
            let cat_ok = category.is_empty()
                || category.eq_ignore_ascii_case("all")
                || v.category.eq_ignore_ascii_case(category);
            if !cat_ok {
                return false;
            }
            if q.is_empty() {
                return true;
            }
            v.title.to_ascii_lowercase().contains(&q)
                || v.category.to_ascii_lowercase().contains(&q)
                || v.summary.to_ascii_lowercase().contains(&q)
        })
        .collect()
}

fn esc(s: &str) -> String {
    s.replace('\\', "\\\\").replace('"', "\\\"")
}

/// Returns a JSON array of matching videos.
pub fn videos_json(category: &str, query: &str) -> String {
    let rows: Vec<String> = filter_videos(category, query)
        .iter()
        .map(|v| {
            format!(
                "{{\"id\":{},\"video_id\":\"{}\",\"title\":\"{}\",\"category\":\"{}\",\"published\":\"{}\",\"duration_mins\":{},\"summary\":\"{}\"}}",
                v.id,
                esc(v.video_id),
                esc(v.title),
                esc(v.category),
                esc(v.published),
                v.duration_mins,
                esc(v.summary)
            )
        })
        .collect();
    format!("[{}]", rows.join(","))
}

/// Deduplicates valid video IDs from a comma-separated string and sums their durations.
pub fn watchlist_summary(ids_csv: &str) -> (usize, u32) {
    let mut seen: Vec<u32> = Vec::new();
    let mut total_mins: u32 = 0;

    for part in ids_csv.split(',') {
        if let Ok(id) = part.trim().parse::<u32>() {
            if !seen.contains(&id) {
                if let Some(video) = VIDEOS.iter().find(|v| v.id == id) {
                    seen.push(id);
                    total_mins += video.duration_mins;
                }
            }
        }
    }
    (seen.len(), total_mins)
}

/// Returns `{"count":N,"total_mins":M}` for the given comma-separated watchlist IDs.
pub fn watchlist_summary_json(ids_csv: &str) -> String {
    let (count, total_mins) = watchlist_summary(ids_csv);
    format!("{{\"count\":{count},\"total_mins\":{total_mins}}}")
}

/// Deterministically selects an Oolii Gang daily quest for the given seed.
pub fn daily_quest(seed: u32) -> &'static str {
    QUESTS[(seed as usize) % QUESTS.len()]
}

/// Returns the category filter list as a JSON array.
pub fn categories_json() -> String {
    let rows: Vec<String> = CATEGORIES
        .iter()
        .map(|c| format!("\"{}\"", esc(c)))
        .collect();
    format!("[{}]", rows.join(","))
}

/// Maps viewport width in CSS pixels to a responsive screen tier.
pub fn viewport_tier(width: u32) -> &'static str {
    match width {
        0..=379 => "xs",
        380..=767 => "mobile",
        768..=1023 => "tablet",
        1024..=1599 => "desktop",
        _ => "ultrawide",
    }
}

/// Returns channel and social metadata as JSON.
pub fn channel_meta_json() -> String {
    format!(
        "{{\"name\":\"{}\",\"handle\":\"{}\",\"tagline\":\"{}\",\"channel_id\":\"{}\",\"youtube\":\"{}\",\"twitch\":\"{}\",\"tiktok\":\"{}\",\"instagram\":\"{}\",\"discord\":\"{}\"}}",
        esc(CHANNEL_NAME),
        esc(HANDLE),
        esc(TAGLINE),
        esc(CHANNEL_ID),
        esc(CHANNEL_URL),
        esc(TWITCH_URL),
        esc(TIKTOK_URL),
        esc(INSTAGRAM_URL),
        esc(DISCORD_URL)
    )
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn all_videos_returned_for_all_or_empty() {
        assert_eq!(filter_videos("All", "").len(), VIDEOS.len());
        assert_eq!(filter_videos("", "").len(), VIDEOS.len());
    }

    #[test]
    fn category_and_search_filter_case_insensitive() {
        assert_eq!(filter_videos("world of warcraft", "").len(), 3);
        assert_eq!(filter_videos("PLAYTHROUGHS", "").len(), 2);
        assert_eq!(filter_videos("Community & Charity", "").len(), 3);
        assert_eq!(filter_videos("All", "silksong").len(), 1);
        assert_eq!(filter_videos("Playthroughs", "phantom").len(), 1);
        assert!(filter_videos("Playthroughs", "warcraft").is_empty());
    }

    #[test]
    fn video_ids_are_unique() {
        for v in VIDEOS {
            assert_eq!(VIDEOS.iter().filter(|x| x.id == v.id).count(), 1);
            assert_eq!(
                VIDEOS.iter().filter(|x| x.video_id == v.video_id).count(),
                1
            );
        }
    }

    #[test]
    fn watchlist_deduplicates_and_sums_minutes() {
        // ID 1 (145m) + ID 4 (190m), duplicate 1 ignored, invalid 999 & "bad" ignored
        assert_eq!(watchlist_summary("1, 4, 1, 999, bad"), (2, 335));
        assert_eq!(watchlist_summary(""), (0, 0));
        assert_eq!(
            watchlist_summary_json("2,3"),
            "{\"count\":2,\"total_mins\":111}"
        );
    }

    #[test]
    fn videos_json_is_valid_shape_and_escaped() {
        let j = videos_json("Playthroughs", "silksong");
        assert!(j.starts_with('[') && j.ends_with(']'));
        assert!(j.contains("\"video_id\":\"S9RkL32oGMI\""));
        assert_eq!(videos_json("Unknown", ""), "[]");
    }

    #[test]
    fn daily_quest_wraps_deterministically() {
        assert_eq!(daily_quest(0), QUESTS[0]);
        assert_eq!(daily_quest(QUESTS.len() as u32), QUESTS[0]);
        assert_eq!(daily_quest(3), QUESTS[3]);
    }

    #[test]
    fn channel_metadata_urls_are_verified() {
        let meta = channel_meta_json();
        assert!(meta.contains("@savoolii"));
        assert!(meta.contains("UCREYeC4bGvSfgDouWL4uSJw"));
        assert!(CHANNEL_URL.starts_with("https://youtube.com/@savoolii"));
        assert!(TWITCH_URL.contains("twitch.tv/savoolii"));
        assert!(DISCORD_URL.contains("discord.gg/"));
    }

    #[test]
    fn categories_and_viewport_tiers_work() {
        let cats = categories_json();
        assert!(cats.starts_with('[') && cats.contains("World of Warcraft"));
        assert_eq!(viewport_tier(320), "xs");
        assert_eq!(viewport_tier(390), "mobile");
        assert_eq!(viewport_tier(768), "tablet");
        assert_eq!(viewport_tier(1440), "desktop");
        assert_eq!(viewport_tier(2560), "ultrawide");
    }
}

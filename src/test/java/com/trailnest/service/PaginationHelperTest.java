package com.trailnest.service;

import org.junit.jupiter.api.Test;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

import static org.junit.jupiter.api.Assertions.*;

class PaginationHelperTest {

    private final PaginationHelper helper = new PaginationHelper(10, 50);

    @Test
    void createPageable_usesDefaults() {
        Pageable pageable = helper.createPageable(0, 0, null, null);
        assertEquals(10, pageable.getPageSize());
        assertEquals(Sort.Direction.DESC, pageable.getSort().getOrderFor("id").getDirection());
    }

    @Test
    void createPageable_respectsMaxSize() {
        Pageable pageable = helper.createPageable(0, 100, "name", "asc");
        assertEquals(50, pageable.getPageSize());
        assertEquals(Sort.Direction.ASC, pageable.getSort().getOrderFor("name").getDirection());
    }
}
